// Zeichenfläche über der 3D-Welt: nimmt die gewohnten flachen Iso-Koordinaten des Spiels an und legt sie
// passend zur 3D-Kamera auf den Boden (Kreise, Linien, Texte, Balken). anker() bindet eine Anzeige an ein Objekt.
const PXE = 45.2548, TAU = Math.PI * 2;
export class Ebene3D {
  constructor(roh, unIso) { this.c = roh; this.un = unIso; this.lw = 1; this.a = null; this.p = [0, 0, 0]; this.k0 = 1; }
  beginn(welt, zoom) { this.w = welt; this.k0 = zoom; this.a = null; this.sin = Math.sin(welt.nei); this.v = Math.cos(welt.nei) / .866; }
  /** flache Koordinaten rund um (fx, fy) hängen ab jetzt am Weltpunkt (x, z); dh = zusätzliche Höhe in Spiel-Bildpunkten */
  anker(fx, fy, x, z, dh = 0) { const q = this.w.bildpunkt(x, this.w.hoehe(x, z) + dh / 39.2, z), k = q[2] / PXE; this.a = { fx, fy, sx: q[0], sy: q[1], k }; }
  los() { this.a = null; }
  m(X, Y) { const a = this.a, p = this.p; if (a) { p[0] = a.sx + (X - a.fx) * a.k; p[1] = a.sy + (Y - a.fy) * a.k * this.v; p[2] = a.k; return p; } const g = this.un(X, Y); this.w.bildpunkt(g.x, this.w.hoehe(g.x, g.y), g.y, p); p[2] /= PXE; return p; }
  beginPath() { this.c.beginPath(); } closePath() { this.c.closePath(); }
  moveTo(x, y) { const p = this.m(x, y); this.c.moveTo(p[0], p[1]); } lineTo(x, y) { const p = this.m(x, y); this.c.lineTo(p[0], p[1]); }
  stroke() { this.c.lineWidth = this.lw * Math.min(1.5, this.k0); this.c.stroke(); } fill() { this.c.fill(); }
  arc(x, y, r, a, b) { const p = this.m(x, y); this.c.arc(p[0], p[1], r * p[2], a, b); }
  ellipse(x, y, rx, ry, rot, a, b) {
    const f = ry / rx; if (this.a || f < .42 || f > .62) { const p = this.m(x, y); this.c.ellipse(p[0], p[1], rx * p[2], ry * p[2] * (f > .42 && f < .62 ? 2 * this.sin : this.v), rot, a, b); return; }
    const n = rx > 90 ? 64 : rx > 30 ? 36 : 22; for (let i = 0; i <= n; i++) { const w = a + (b - a) * i / n, p = this.m(x + Math.cos(w) * rx, y + Math.sin(w) * ry); this.c[i ? 'lineTo' : 'moveTo'](p[0], p[1]); } if (Math.abs(b - a) > TAU - .01) this.c.closePath();
  }
  rect(x, y, w, h) { const p = this.m(x, y); this.c.rect(p[0], p[1], w * p[2], h * p[2]); }
  fillRect(x, y, w, h) { const p = this.m(x + w / 2, y + h); this.c.fillRect(p[0] - w * p[2] / 2, p[1] - h * p[2], w * p[2], h * p[2]); }
  strokeRect(x, y, w, h) { const p = this.m(x + w / 2, y + h); this.c.lineWidth = this.lw; this.c.strokeRect(p[0] - w * p[2] / 2, p[1] - h * p[2], w * p[2], h * p[2]); }
  drawImage(b, x, y, w, h) { const p = this.m(x + w / 2, y + h / 2); this.c.drawImage(b, p[0] - w * p[2] / 2, p[1] - h * p[2] / 2, w * p[2], h * p[2]); }
  fillText(t, x, y) { const p = this.m(x, y), k = Math.max(.85, Math.min(1.35, p[2])); this.c.save(); this.c.translate(p[0], p[1]); this.c.scale(k, k); this.c.fillText(t, 0, 0); this.c.restore(); }
  measureText(t) { return this.c.measureText(t); }
  setLineDash(l) { this.c.setLineDash(l.map(v => v * this.k0)); }
  createLinearGradient(x0, y0, x1, y1) { const a = this.m(x0, y0), ax = a[0], ay = a[1], b = this.m(x1, y1); return this.c.createLinearGradient(ax, ay, b[0], b[1]); }
  save() { this.c.save(); } restore() { this.c.restore(); }
  set lineWidth(v) { this.lw = v; } get lineWidth() { return this.lw; }
  set lineDashOffset(v) { this.c.lineDashOffset = v * this.k0; }
}
for (const n of ['strokeStyle', 'fillStyle', 'globalAlpha', 'font', 'textAlign', 'textBaseline', 'globalCompositeOperation']) Object.defineProperty(Ebene3D.prototype, n, { set(v) { this.c[n] = v; }, get() { return this.c[n]; } });
