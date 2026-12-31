// Verbindung zwischen den Handys einer Lobby.
// Die Seite hat keinen eigenen Server. Nachrichten laufen deshalb über öffentliche MQTT-Vermittler, und zwar
// gleichzeitig über alle: Fällt einer aus, merkt man nichts. Jede Nachricht ist mit einem Schlüssel aus dem
// Lobby-Code verschlüsselt (AES-GCM), die Vermittler sehen also nur Zeichensalat.
class Funk {
  static VERMITTLER = self.IMPOSTER_VERMITTLER || [
    'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt',
  ];
  static ZEICHEN = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // ohne I, L, O, 0, 1
  static neuerCode() { return Array.from(crypto.getRandomValues(new Uint32Array(6)), z => Funk.ZEICHEN[z % 31]).join(''); }
  static kennung() { return Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(16).padStart(2, '0')).join(''); }

  // host: true hört auf die Gäste, false auf den Host. empfang(objekt), status(verbunden?)
  constructor(code, host, empfang, status) {
    Object.assign(this, { host, empfang, status, gesehen: new Set(), leitungen: [], zu: false });
    this.bereit = this.#schluessel(code).then(() => { if (!this.zu) this.leitungen = Funk.VERMITTLER.map(url => this.#leitung(url)); });
    this.puls = setInterval(() => this.leitungen.forEach(l => l.offen && l.ws.send(new Uint8Array([0xC0, 0]))), 25000);
    this.wach = () => { if (!document.hidden) this.leitungen.forEach(l => l.pruefen()); };
    document.addEventListener('visibilitychange', this.wach); addEventListener('online', this.wach);
  }
  get verbunden() { return this.leitungen.some(l => l.offen); }

  async #schluessel(code) {
    const t = new TextEncoder(), roh = await crypto.subtle.importKey('raw', t.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 150000, salt: t.encode('imposter-lobby-1') }, roh, 384));
    this.key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const raum = 'imposter-spiel/' + Array.from(bits.slice(32), b => b.toString(16).padStart(2, '0')).join('');
    this.hoere = raum + (this.host ? '/h' : '/g'); this.sende = raum + (this.host ? '/g' : '/h');
  }

  #leitung(url) {
    const l = { offen: false, ws: null, warte: 1000, uhr: 0 };
    const los = () => {
      clearTimeout(l.uhr); if (this.zu) return;
      let puffer = new Uint8Array(0), ws;
      try { ws = l.ws = new WebSocket(url, 'mqtt'); } catch { return; }
      ws.binaryType = 'arraybuffer';
      const frist = setTimeout(() => ws.close(), 9000);
      ws.onopen = () => ws.send(Funk.paket(0x10, [...Funk.text('MQTT'), 4, 2, 0, 60, ...Funk.text('imp' + Funk.kennung())]));
      ws.onmessage = e => {
        const neu = new Uint8Array(puffer.length + e.data.byteLength); neu.set(puffer); neu.set(new Uint8Array(e.data), puffer.length); puffer = neu;
        for (;;) { // ein Paket kann geteilt oder zusammen mit anderen ankommen
          let laenge = 0, i = 1, faktor = 1, b;
          do { if (i >= puffer.length) return; b = puffer[i++]; laenge += (b & 127) * faktor; faktor *= 128; } while (b & 128 && i < 6);
          if (puffer.length < i + laenge) return;
          const typ = puffer[0] >> 4, daten = puffer.slice(i, i + laenge); puffer = puffer.slice(i + laenge);
          if (typ === 2 && daten[1] === 0) ws.send(Funk.paket(0x82, [0, 1, ...Funk.text(this.hoere), 0]));
          if (typ === 9) { clearTimeout(frist); l.offen = true; l.warte = 1000; this.status(true); }
          if (typ === 3) this.#rein(daten.slice(2 + daten[0] * 256 + daten[1]));
        }
      };
      ws.onerror = () => {};
      ws.onclose = () => {
        clearTimeout(frist); if (l.ws !== ws) return;
        l.offen = false; this.status(this.verbunden);
        if (!this.zu) { l.uhr = setTimeout(los, l.warte); l.warte = Math.min(l.warte * 2, 15000); }
      };
    };
    l.pruefen = () => { if (!l.ws || l.ws.readyState > 1) { l.warte = 1000; los(); } };
    los(); return l;
  }

  async #rein(daten) {
    try {
      const klar = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: daten.slice(0, 12) }, this.key, daten.slice(12));
      const { m, d } = JSON.parse(new TextDecoder().decode(klar));
      if (this.zu || this.gesehen.has(m)) return; // kam schon über einen anderen Vermittler
      this.gesehen.add(m); if (this.gesehen.size > 1000) this.gesehen.delete(this.gesehen.values().next().value);
      this.empfang(d);
    } catch (e) { if (e.name !== 'OperationError') console.warn(e); }
  }
  async senden(d) {
    await this.bereit; if (this.zu) return;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const geheim = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, new TextEncoder().encode(JSON.stringify({ m: Funk.kennung(), d }))));
    const p = Funk.paket(0x30, [...Funk.text(this.sende), ...iv, ...geheim]);
    this.leitungen.forEach(l => l.offen && l.ws.readyState === 1 && l.ws.send(p));
  }
  schliessen() {
    this.zu = true; clearInterval(this.puls); document.removeEventListener('visibilitychange', this.wach); removeEventListener('online', this.wach);
    this.leitungen.forEach(l => { clearTimeout(l.uhr); l.ws?.close(); });
  }

  static text(s) { const b = new TextEncoder().encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  static paket(kopf, inhalt) {
    const l = []; let n = inhalt.length;
    do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; l.push(b); } while (n);
    return new Uint8Array([kopf, ...l, ...inhalt]);
  }
}
