/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Summary → PDF, built on a canvas (Arabic shaping comes from the browser) and wrapped in a minimal PDF. */
(function () {
  'use strict';

  var PW = 1240, PH = 1754;   /* A4 at 150 dpi */
  var M = 92;
  var CW = PW - M * 2;

  var C = {
    ink: '#171423', mut: '#56536b', acc: '#6a58c8', acc2: '#8b7ae8',
    soft: '#f4f1ff', line: '#e2dff0', dim: '#8d89a3', white: '#ffffff'
  };
  var FONT = 'Plex, Tahoma, sans-serif';

  function font(size, weight) { return weight + ' ' + size + 'px ' + FONT; }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function Doc() {
    this.pages = [];
    this.ctx = null;
    this.y = 0;
    this.addPage();
  }

  Doc.prototype.addPage = function () {
    var cv = document.createElement('canvas');
    cv.width = PW; cv.height = PH;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = C.white; ctx.fillRect(0, 0, PW, PH);
    ctx.textBaseline = 'alphabetic';
    this.pages.push(cv);
    this.ctx = ctx;
    this.y = this.pages.length > 1 ? M + 46 : M;
  };

  Doc.prototype.room = function (h) {
    return this.y + h <= PH - M - 46;
  };

  Doc.prototype.need = function (h) {
    if (!this.room(h)) { this.addPage(); return true; }
    return false;
  };

  Doc.prototype.wrap = function (str, size, weight, maxW) {
    var ctx = this.ctx;
    ctx.font = font(size, weight);
    var words = String(str).split(/\s+/).filter(Boolean);
    var out = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (!cur || ctx.measureText(t).width <= maxW) cur = t;
      else { out.push(cur); cur = words[i]; }
    }
    if (cur) out.push(cur);
    return out;
  };

  Doc.prototype.lines = function (lines, o) {
    var size = o.size || 20, weight = o.weight || 400, lh = o.lh || Math.round(size * 1.7);
    var x = o.x != null ? o.x : PW - M;
    for (var i = 0; i < lines.length; i++) {
      this.need(lh);
      var ctx = this.ctx;
      ctx.direction = 'rtl';
      ctx.font = font(size, weight);
      ctx.fillStyle = o.color || C.ink;
      ctx.textAlign = o.align || 'right';
      ctx.fillText(lines[i], x, this.y + size * 0.9);
      this.y += lh;
    }
  };

  Doc.prototype.label = function (txt) {
    this.need(46);
    var ctx = this.ctx;
    ctx.direction = 'rtl';
    ctx.font = font(17, 600);
    ctx.fillStyle = C.acc;
    ctx.textAlign = 'right';
    ctx.fillText(txt, PW - M, this.y + 18);
    this.y += 32;
  };

  /* ---------- blocks ---------- */
  function axisHeight(doc, data) {
    var h = 64 + 26;
    h += doc.wrap(data.key, 20, 400, CW - 52).length * 34 + 58 + 26;
    h += 32;
    data.points.forEach(function (p) { h += Math.max(40, doc.wrap(p, 20, 400, CW - 56).length * 33) + 7; });
    h += 8 + 32;
    h += doc.wrap(data.terms.join('  ·  '), 18, 400, CW).length * 32 + 34;
    return h;
  }

  function axisBlock(doc, sec, data, count) {
    var need = axisHeight(doc, data);
    var full = PH - 2 * M - 96;
    if (!doc.room(need) && need <= full && doc.y > M + 60) doc.addPage();
    doc.need(120);
    var ctx = doc.ctx;
    var bandH = 64;
    var by = doc.y;
    roundRect(ctx, PW - M - CW, by, CW, bandH, 16);
    ctx.fillStyle = C.soft; ctx.fill();
    ctx.fillStyle = C.acc2;
    roundRect(ctx, PW - M - 7, by + 12, 7, bandH - 24, 3.5); ctx.fill();

    ctx.direction = 'rtl';
    ctx.font = font(27, 600);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'right';
    ctx.fillText(sec.name, PW - M - 26, by + 41);

    ctx.font = font(17, 400);
    ctx.fillStyle = C.dim;
    ctx.textAlign = 'left';
    ctx.fillText(count + ' ' + (count >= 3 && count <= 10 ? 'أسئلة' : 'سؤال'), M + 20, by + 40);
    doc.y = by + bandH + 26;

    /* أهم نقطة */
    var keyLines = doc.wrap(data.key, 20, 400, CW - 52);
    var boxH = keyLines.length * 34 + 58;
    doc.need(boxH + 8);
    var ky = doc.y;
    ctx = doc.ctx;
    roundRect(ctx, PW - M - CW, ky, CW, boxH, 16);
    ctx.fillStyle = '#faf8ff'; ctx.fill();
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke();
    ctx.direction = 'rtl';
    ctx.font = font(16, 600); ctx.fillStyle = C.acc; ctx.textAlign = 'right';
    ctx.fillText('أهم نقطة', PW - M - 24, ky + 32);
    doc.y = ky + 52;
    doc.lines(keyLines, { size: 20, weight: 400, lh: 34, x: PW - M - 24, color: C.ink });
    doc.y = ky + boxH + 26;

    /* أهم 5 حاجات */
    doc.label('أهم 5 حاجات بتتسأل');
    for (var k = 0; k < data.points.length; k++) {
      var ls = doc.wrap(data.points[k], 20, 400, CW - 56);
      var hh = Math.max(40, ls.length * 33);
      doc.need(hh + 10);
      var cy = doc.y + 17;
      ctx = doc.ctx;
      ctx.beginPath();
      ctx.arc(PW - M - 16, cy, 15, 0, Math.PI * 2);
      ctx.fillStyle = C.soft; ctx.fill();
      ctx.direction = 'ltr';
      ctx.font = '600 16px ui-monospace, Menlo, monospace';
      ctx.fillStyle = C.acc; ctx.textAlign = 'center';
      ctx.fillText(String(k + 1), PW - M - 16, cy + 6);
      doc.lines(ls, { size: 20, weight: 400, lh: 33, x: PW - M - 46, color: C.ink });
      doc.y += 7;
    }

    /* المصطلحات والأسماء */
    doc.y += 8;
    doc.label('المصطلحات والأسماء');
    doc.lines(doc.wrap(data.terms.join('  ·  '), 18, 400, CW), { size: 18, weight: 400, lh: 32, color: C.acc });
    doc.y += 34;
  }

  function cover(doc, meta, secs) {
    var ctx = doc.ctx;
    doc.y = M + 26;

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.font = font(16, 600);
    ctx.fillStyle = C.acc;
    ctx.fillText('اختبار علم النفس', PW - M, doc.y + 12);
    doc.y += 46;

    ctx.font = font(52, 600);
    ctx.fillStyle = C.ink;
    ctx.fillText('الملخص', PW - M, doc.y + 44);
    doc.y += 74;

    doc.lines(doc.wrap('الست محاور في صفحة واحدة: أهم نقطة في كل محور، أهم 5 حاجات بتتسأل فيها، والمصطلحات والأسماء اللي لازم تفضل في دماغك.', 21, 400, CW),
      { size: 21, weight: 400, lh: 36, color: C.mut });
    doc.y += 16;

    /* a thin rule */
    ctx = doc.ctx;
    ctx.fillStyle = C.line;
    ctx.fillRect(PW - M - CW, doc.y, CW, 2);
    doc.y += 34;

    var names = secs.map(function (s) { return s.name; }).join('  ·  ');
    doc.lines(doc.wrap(names, 18, 400, CW), { size: 18, weight: 400, lh: 32, color: C.dim });
    doc.y += 30;
  }

  function footers(doc) {
    var n = doc.pages.length;
    doc.pages.forEach(function (cv, i) {
      var ctx = cv.getContext('2d');
      var y = PH - M + 6;
      ctx.fillStyle = C.line;
      ctx.fillRect(PW - M - CW, y - 34, CW, 2);
      ctx.direction = 'rtl';
      ctx.font = font(15, 400);
      ctx.fillStyle = C.dim;
      ctx.textAlign = 'right';
      ctx.fillText('remoon.is-a.dev/depi', PW - M, y);
      ctx.textAlign = 'left';
      ctx.direction = 'ltr';
      ctx.fillText((i + 1) + ' / ' + n, M, y);
      if (i > 0) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = font(15, 600);
        ctx.fillStyle = C.acc;
        ctx.fillText('الملخص · اختبار علم النفس', PW - M, M + 4);
      }
    });
  }

  /* ---------- PDF container ---------- */
  function ascii(s) {
    var a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0xff;
    return a;
  }

  function buildPDF(images) {
    var n = images.length;
    var parts = [], len = 0;
    function push(x) {
      var b = typeof x === 'string' ? ascii(x) : x;
      parts.push(b); len += b.length;
    }
    var offs = [];
    var pageIds = [], contIds = [], imgIds = [];
    var next = 3, i;
    for (i = 0; i < n; i++) { pageIds.push(next++); contIds.push(next++); imgIds.push(next++); }

    push('%PDF-1.4\n');

    offs[1] = len;
    push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    var kids = pageIds.map(function (id) { return id + ' 0 R'; }).join(' ');
    offs[2] = len;
    push('2 0 obj\n<< /Type /Pages /Count ' + n + ' /Kids [' + kids + '] >>\nendobj\n');

    for (i = 0; i < n; i++) {
      var pid = pageIds[i], cid = contIds[i], iid = imgIds[i];
      offs[pid] = len;
      push(pid + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ' +
        '/Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R >>\nendobj\n');

      var content = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
      offs[cid] = len;
      push(cid + ' 0 obj\n<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream\nendobj\n');

      var img = images[i];
      offs[iid] = len;
      push(iid + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + PW + ' /Height ' + PH +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n');
      push(img);
      push('\nendstream\nendobj\n');
    }

    var maxId = next - 1;
    var xrefPos = len;
    var xref = 'xref\n0 ' + (maxId + 1) + '\n0000000000 65535 f \n';
    for (i = 1; i <= maxId; i++) xref += ('0000000000' + (offs[i] || 0)).slice(-10) + ' 00000 n \n';
    push(xref);
    push('trailer\n<< /Size ' + (maxId + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n');

    var out = new Uint8Array(len), p = 0;
    for (i = 0; i < parts.length; i++) { out.set(parts[i], p); p += parts[i].length; }
    return out;
  }

  function pageJPEG(cv) {
    return new Promise(function (res, rej) {
      cv.toBlob(function (b) {
        if (!b) { rej(new Error('toBlob failed')); return; }
        var fr = new FileReader();
        fr.onload = function () { res(new Uint8Array(fr.result)); };
        fr.onerror = function () { rej(new Error('read failed')); };
        fr.readAsArrayBuffer(b);
      }, 'image/jpeg', 0.9);
    });
  }

  function build(opt) {
    var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    var loads = [];
    if (document.fonts && document.fonts.load) {
      loads.push(document.fonts.load('400 20px Plex').catch(function () {}));
      loads.push(document.fonts.load('600 27px Plex').catch(function () {}));
    }
    return Promise.all([fonts].concat(loads)).then(function () {
      var doc = new Doc();
      cover(doc, opt.meta || {}, opt.secs);
      (opt.secs || []).forEach(function (s) {
        var data = (opt.summary || {})[s.id];
        if (!data) return;
        axisBlock(doc, s, data, opt.counts[s.id] || 0);
      });
      footers(doc);
      return Promise.all(doc.pages.map(pageJPEG));
    }).then(function (images) {
      return new Blob([buildPDF(images)], { type: 'application/pdf' });
    });
  }

  window.PSYCH_PDF = { build: build };
})();
