/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* محرك التلخيص والتحليل — شغال كله على جهازك، من غير إنترنت ومن غير أي خدمة خارجية */
(function (root) {
  'use strict';

  const AR_STOP = new Set(`في من على الى إلى عن مع هذا هذه ذلك تلك هو هي هم هن انا أنا نحن انت أنت كان كانت يكون تكون ان أن إن إنه انه انها إنها التي الذي الذين اللي ده دي دول كل بعض او أو ثم لكن لا لم لن قد ما ماذا لماذا كيف حيث اذا إذا اي أي عند عندما بين بعد قبل خلال حتى منذ هناك هنا ايضا أيضا فقط جدا كما لقد وقد وهو وهي وان وأن بأن لأن لان به بها بهم له لها لهم منه منها فيه فيها عليه عليها اليه اليها ضد غير سوى مثل بل ليس ليست يمكن يجب هل كذلك أيضا أيضاً بينما حين بينما والتي والذي وهذه وذلك فإن وإن وقد وكان`.split(/\s+/));
  const EN_STOP = new Set(`the a an and or but if of to in on at by for with from as is are was were be been being this that these those it its they them their we our you your he she his her i not no do does did can could should would will may might must have has had than then so such which who whom what when where why how also into over under about between after before during per each any all some more most other both same very just only own too via etc`.split(/\s+/));

  /* ---- تطبيع عربي: نشيل التشكيل والتطويل ونوحّد الحروف للمقارنة بس ---- */
  const strip = s => String(s || '').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '');
  const norm = s => strip(s).toLowerCase()
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[ؤئ]/g, 'ء').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
  /* ---- اللغات: كشف تلقائي، وقواعد للغات اللي مفيش بين كلماتها مسافات (صيني/ياباني/كوري) ---- */
  const HAN = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]|[\u{20000}-\u{2FA1F}]/u;
  const CJK_G = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]|[\u{20000}-\u{2FA1F}]/gu;
  const CJK_CH = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]|[\u{20000}-\u{2FA1F}]/u;
  const CJK_STOP = new Set(`的 了 是 在 和 有 我 你 他 她 它 们 这 那 也 都 就 而 与 及 或 但 却 很 更 最 不 没 无 要 会 能 可 把 被 让 从 对 为 以 于 由 向 到 给 比 跟 同 又 再 还 只 才 已 曾 将 正 着 过 地 得 之 其 此 该 各 每 些 个 种 样 里 中 上 下 前 后 时 内 外 间 我们 你们 他们 她们 它们 自己 什么 怎么 为什么 因为 所以 但是 而且 或者 以及 如果 虽然 然后 因此 由于 对于 关于 根据 通过 这些 那些 这个 那个 这样 那样 一个 一种 一些 没有 不是 就是 可以 应该 需要 已经 还是 只是 还有 并且 而是 于是 然而 例如 比如 其中 之后 之前 时候 地方 东西 事情 情况 一样 不同 一定 可能 表示 进行 具有 包括 成为 作为 用来 通常 往往 非常 比较 相当 特别 尤其 甚至 无论 不管 只要 只有 除了 即使 尽管 按照 依据 随着 什么 怎么 怎样 如何 是否 一切 各种 整个 全部 部分 之间 方面`.split(/\s+/).filter(Boolean));
  const LANG_NATIVE = { ar: 'العربية', en: 'English', zh: '中文', ja: '日本語', ko: '한국어', ru: 'Русский', hi: 'हिन्दी', th: 'ไทย', el: 'Ελληνικά', he: 'עברית', other: '—' };
  const LANG_AR = { ar: 'العربي', en: 'الإنجليزي', zh: 'الصيني', ja: 'الياباني', ko: 'الكوري', ru: 'الروسي', hi: 'الهندي', th: 'التايلاندي', el: 'اليوناني', he: 'العبري', other: 'مش معروف' };
  const SCRIPT_RE = {
    ar: /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g,
    latin: /[A-Za-z\u00C0-\u024F]/g,
    han: /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/g,
    kana: /[\u3040-\u30FF]/g,
    hangul: /[\uAC00-\uD7AF\u1100-\u11FF]/g,
    cyr: /[\u0400-\u04FF]/g,
    deva: /[\u0900-\u097F]/g,
    thai: /[\u0E00-\u0E7F]/g,
    grek: /[\u0370-\u03FF]/g,
    hebr: /[\u0590-\u05FF]/g
  };
  const isCJK = s => CJK_CH.test(String(s || ''));

  /* كشف اللغة من الحروف نفسها، من غير أي خدمة برّه */
  function detectLang(text) {
    const t = String(text || '');
    const c = {}; let total = 0;
    for (const k in SCRIPT_RE) { const n = (t.match(SCRIPT_RE[k]) || []).length; c[k] = n; total += n; }
    let code = 'other';
    if (!total) return { code: 'other', name: LANG_NATIVE.other, conf: 0, counts: c };
    const han = c.han, kana = c.kana, hang = c.hangul;
    if (kana > 0 && kana >= han * 0.06) code = 'ja';
    else if (hang > 0 && hang >= total * 0.15) code = 'ko';
    else if (han > 0 && han >= total * 0.15) code = 'zh';
    else if (c.ar > 0 && c.ar >= c.latin) code = 'ar';
    else if (c.latin > 0) code = 'en';
    else if (c.cyr > 0) code = 'ru';
    else if (c.deva > 0) code = 'hi';
    else if (c.thai > 0) code = 'th';
    else if (c.grek > 0) code = 'el';
    else if (c.hebr > 0) code = 'he';
    const main = code === 'zh' ? han : code === 'ja' ? han + kana : code === 'ko' ? hang : (code === 'en' ? c.latin : (c[code] || 0));
    return { code: code, name: LANG_NATIVE[code] || LANG_NATIVE.other, ar: LANG_AR[code] || LANG_AR.other, conf: Math.round((main / total) * 100) / 100, counts: c };
  }

  /* اختيار المستخدم للغة المادة بيسبق الكشف التلقائي */
  const LANG_MEMO = new Map();
  function memoLang(text, code) {
    if (!text) return;
    LANG_MEMO.set(String(text), code);
    if (LANG_MEMO.size > 12) LANG_MEMO.delete(LANG_MEMO.keys().next().value);
  }
  function setLang(text, code) {
    if (!text) return;
    if (!code || code === 'auto') { LANG_MEMO.delete(String(text)); return; }
    memoLang(text, code);
  }
  function langOf(text) {
    const k = String(text || '');
    const hit = LANG_MEMO.get(k);
    if (hit) return hit;
    const code = detectLang(k.slice(0, 20000)).code;
    memoLang(k, code);
    return code;
  }

  /* تقسيم الكلمات في اللغات اللي مفيش بينها مسافات: Intl.Segmenter، ولو مش موجود نقطّع ثنائيات */
  let SEG = null, SEG_TRIED = false;
  function segmenter() {
    if (SEG_TRIED) return SEG;
    SEG_TRIED = true;
    try { if (typeof Intl !== 'undefined' && Intl.Segmenter) SEG = new Intl.Segmenter('zh', { granularity: 'word' }); } catch (e) { SEG = null; }
    return SEG;
  }
  function pairs(run) {
    const out = [];
    if (run.length <= 2) return run ? [run] : out;
    for (let i = 0; i + 1 < run.length; i += 2) out.push(run.slice(i, i + 2));
    if (run.length % 2) out.push(run.slice(-1));
    return out;
  }
  function cjkWords(run) {
    const sg = segmenter();
    if (sg) {
      try {
        const out = [];
        for (const part of sg.segment(run)) if (part.isWordLike) out.push(part.segment);
        if (out.length) return out;
      } catch (e) {}
    }
    return pairs(run);
  }

  const stem = w => {
    const s = String(w || '');
    if (isCJK(s)) return s;
    let n = norm(s);
    n = n.replace(/^(وال|بال|كال|فال|لل|ال)(?=.{3,})/, '');
    if (n.length > 4 && /^و/.test(n)) n = n.slice(1);
    if (n.length > 5 && /(ها|هم|هن|كم|نا)$/.test(n)) n = n.slice(0, -2);
    return n;
  };
  const isStop = w => {
    const s = String(w || '');
    if (isCJK(s)) return s.length < 2 || CJK_STOP.has(s);
    const n = norm(s);
    return AR_STOP.has(s) || AR_STOP.has(n) || EN_STOP.has(n) || n.length < 3;
  };

  const WORD = /[\p{L}\p{N}_]+/gu;
  const AR_CH = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const DIGIT = /[0-9\u0660-\u0669\u06F0-\u06F9]/;
  function words(s) {
    const str = strip(s);
    if (!CJK_CH.test(str)) return str.match(WORD) || [];
    const out = [];
    const re = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]+|[\p{L}\p{N}_]+/gu;
    let m;
    while ((m = re.exec(str))) {
      if (CJK_CH.test(m[0])) { const ws = cjkWords(m[0]); for (const w of ws) out.push(w); }
      else out.push(m[0]);
    }
    return out;
  }
  /* طول النص بوحدات مفهومة للغة: كلمات للعربي/الإنجليزي، حروف للصيني */
  const wlen = s => (isCJK(s) ? (String(s).match(CJK_G) || []).length : words(s).length);
  const isArabic = s => (String(s).match(/[\u0600-\u06FF]/g) || []).length > (String(s).match(/[A-Za-z]/g) || []).length;
  const contentWords = s => words(s).filter(w => !isStop(w));

  /* ---- تقسيم جمل ---- */
  /* الصيني/الياباني بيقفل الجملة بعلامة من غير مسافة بعدها، فبنقسّم على العلامة نفسها */
  const CJK_END = /[。！？；…]/;
  const CJK_CLOSER = /[」』”’\u3009\u300B\u300D\u300F\u3011）\)\]】]/;
  function splitCJKLine(line) {
    const out = []; let cur = '';
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]; cur += ch;
      if (CJK_END.test(ch)) {
        while (i + 1 < line.length && (CJK_CLOSER.test(line[i + 1]) || CJK_END.test(line[i + 1]))) cur += line[++i];
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  /* سطر طويل من غير علامات ترقيم: نقسمه على الفواصل عشان مايبقاش جملة واحدة طويلة */
  function splitLongCJK(piece) {
    const n = (piece.match(CJK_G) || []).length;
    if (n <= 120) return [piece];
    const parts = piece.split(/(?<=[，、,；])/);
    const out = []; let cur = '';
    for (const part of parts) {
      if (((cur + part).match(CJK_G) || []).length > 80 && cur) { out.push(cur.trim()); cur = part; }
      else cur += part;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function splitSentences(block) {
    const t = String(block).replace(/\r/g, '').replace(/[ \t]+/g, ' ');
    const forced = langOf(t);
    const forcedCJK = forced === 'zh' || forced === 'ja' || forced === 'ko';
    const out = [];
    t.split(/\n+/).forEach(line => {
      line = line.trim(); if (!line) return;
      const chunks = (forcedCJK || CJK_CH.test(line)) ? splitCJKLine(line) : [line];
      chunks.forEach(chunk => {
        splitLongCJK(chunk).forEach(piece => {
          // نقطة/استفهام/تعجب في آخر الجملة، مع مراعاة الاختصارات والأرقام العشرية
          piece.split(/(?<=[.!?؟۔…])\s+(?=[^\s])/).forEach(p => {
            p = p.trim();
            const min = CJK_CH.test(p) ? 2 : 4;
            if (p.length >= min) out.push(p);
          });
        });
      });
    });
    return out;
  }
  const sentences = text => splitSentences(text);

  /* ---- عناوين وأقسام ---- */
  const HEAD_HINT = /^(?:الفصل|الباب|الوحدة|الدرس|المقدمة|مقدمة|الخاتمة|الخلاصة|الملخص|ملخص|أولا|أولاً|اولا|ثانيا|ثانياً|ثالثا|ثالثاً|رابعا|رابعاً|خامسا|خامساً|سادسا|سابعا|ثامنا|تاسعا|عاشرا|ملاحظة|تعريف|قاعدة|قواعد|شروط|خطوات|أنواع|انواع|أعراض|اعراض|أسباب|اسباب|علاج|تشخيص|تمرين|تمارين|أسئلة|اسئلة|المراجع|المصادر|Chapter|Section|Unit|Lesson|Introduction|Summary|Conclusion|Definition|Types|Causes|Symptoms|Treatment|Diagnosis|Module|Topic|Part|Exercise|Exercises|Activity|Activities|Vocabulary|Grammar|Reading|Writing|Listening|Speaking|Objectives|Key terms|Key words|Review|Revision|Appendix|Glossary|Assessment|Worksheet|Practice|Notes|Example|Examples)(?=[\s:：\-–]|$)/i;

  function isHeading(line, nextLine, prevLine) {
    const t = String(line || '').trim();
    if (!t || t.length > 80) return false;
    if (CJK_CH.test(t)) {
      const structural = /^第[一二三四五六七八九十百千零〇0-9０-９]+[章节節讲课課单元單元篇部分回]/.test(t)
        || /^[（(]?[一二三四五六七八九十]+[）)、.．]/.test(t)
        || (/^[0-9０-９]+[、.．]/.test(t) && t.length <= 24)
        || (/[：:]$/.test(t) && t.length <= 22);
      if (structural) return true;
      const prev = String(prevLine || '').trim();
      if (prev && !/[。！？；…]$/.test(prev)) return false;
      if (t.length <= 20 && !/[。！？；，]$/.test(t) && nextLine && wlen(nextLine) >= 12) return true;
      return false;
    }
    if (/[.!?؟]$/.test(t) && !/[:：]$/.test(t)) return false;
    const w = words(t).length;
    if (!w || w > 14) return false;
    if (HEAD_HINT.test(t)) return true;
    if (/^[\(\[]?(?:[0-9\u0660-\u0669]{1,2}|[IVXLC]{1,5})[\.\)\-–:]\s*\S/.test(t)) return true;
    if (/[:：]$/.test(t) && w <= 8) return true;
    // عناوين إنجليزي بحروف كابيتال (مناهج برّه مصر)
    if (/^[A-Z0-9][A-Z0-9 &'’\-–:,.()\/]{3,}$/.test(t) && /[A-Z]{3,}/.test(t) && w <= 9) return true;
    if (/^(chapter|unit|module|lesson|topic|part|section)\s+[0-9ivxlc]+\b/i.test(t)) return true;
    if (w <= 6 && nextLine && words(nextLine).length >= 10) return true;
    return false;
  }

  /**
   * يقطّع النص لأقسام: كل قسم عنوان + جمله.
   * القسم الأول عنوانه "بداية النص" لو مفيش عنوان قبل أول كلام.
   */
  function sections(text) {
    const rawLines = String(text).replace(/\r/g, '').split(/\n+/);
    const lines = rawLines.slice();
    const out = [];
    let docTitle = '';
    // أول سطر قصير وبعده عنوان مباشرة = عنوان المذكرة نفسها
    const firstIdx = lines.findIndex(l => l.trim());
    if (firstIdx >= 0) {
      const first = lines[firstIdx].trim();
      const second = (lines.slice(firstIdx + 1).find(l => l.trim()) || '').trim();
      if (words(first).length <= 10 && first.length <= 70 && !/[.!?؟]$/.test(first) && isHeading(second, '')) {
        docTitle = first.replace(/[:：]\s*$/, '');
        lines.splice(firstIdx, 1);
      }
    }
    let cur = { title: 'بداية النص', lines: [] };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const next = (lines.slice(i + 1).find(l => l.trim()) || '').trim();
      const prevLine = i > 0 ? lines[i - 1] : '';
      if (isHeading(line, next, prevLine)) {
        if (cur.lines.length) out.push(cur);
        else if (!docTitle && !out.length) docTitle = line.replace(/[:：]\s*$/, '');
        cur = { title: line.replace(/[:：]\s*$/, ''), lines: [] };
      } else {
        cur.lines.push(line);
      }
    }
    if (cur.lines.length) out.push(cur);
    const secs = out.map((s, i) => {
      const sents = splitSentences(s.lines.join('\n'));
      return { title: s.title, index: i, sentences: sents };
    }).filter(s => s.sentences.length);
    secs.docTitle = docTitle;
    // لو النص كله اتقسم لعناوين بس ومفيش جمل، نرجّع قسم واحد
    if (!secs.length) { const one = [{ title: 'النص', index: 0, sentences: splitSentences(text) }]; one.docTitle = docTitle; return one; }
    return secs;
  }

  /* ---- تكرار الكلمات ---- */
  function freq(text) {
    const f = new Map(); const surface = new Map();
    words(text).forEach(w => {
      if (isStop(w)) return;
      const s = stem(w);
      f.set(s, (f.get(s) || 0) + 1);
      if (!surface.has(s)) surface.set(s, new Map());
      const m = surface.get(s); m.set(w, (m.get(w) || 0) + 1);
    });
    return { f, surface };
  }
  const bestSurface = (surface, s) => {
    let b = '', c = 0;
    (surface.get(s) || new Map()).forEach((n, w) => { if (n > c) { b = w; c = n; } });
    return b || s;
  };

  function keywords(text, n = 12) {
    const { f, surface } = freq(text);
    const heads = new Set(contentWords(sections(text).map(s => s.title).join(' ') + ' ' + (sections(text).docTitle || '')).map(stem));
    let list = [...f.entries()]
      .map(([s, c]) => ({ stem: s, count: c, boost: heads.has(s) ? 1.5 : 1 }))
      .sort((a, b) => (b.count * b.boost) - (a.count * a.boost));
    // في الصيني كلمة مرة واحدة غالبًا مش مصطلح: نفضّل اللي اتكررت
    if (CJK_CH.test(String(text)) && list.length > n) {
      const rep = list.filter(x => x.count >= 2);
      if (rep.length >= Math.min(n, 4)) list = rep.concat(list.filter(x => x.count < 2));
    }
    return list.slice(0, n).map(x => ({ stem: x.stem, word: bestSurface(surface, x.stem), count: x.count }));
  }

  /* ---- أدوات التقييم ---- */
  const CUE = /(أهم|اهم|يجب|لازم|قاعدة|قواعد|نتيجة|نتيجه|لذلك|لان|لأن|يؤدي|يؤدى|يعتمد|تعريف|يعرف|يقصد|ملاحظة|مثال|خطوات|شروط|مراحل|ينقسم|يتكون|يتكون|يشمل|يعتبر|تعتبر|الفرق|مقارنة|زيادة|نقص|ارتفاع|انخفاض|سبب|أسباب|اعراض|أعراض|علاج|تشخيص|وقاية|importance|important|must|should|therefore|because|results|defined|causes|symptoms|treatment|steps|types|function)/i;
  const DEF_PAT = /(هو|هي|هم|هن|يعني|تعني|يعرف بأنه|تعرف بأنها|يقصد به|يقصد بها|عبارة عن|يسمى|تسمى|is defined as|refers to|means|is a|are a|is an|are an|:)/i;
  const UNIT = /(%|٪|مل|مللي|لتر|كجم|كيلو|جرام|جم|متر|سم|مم|ساعة|دقيقة|ثانية|سنة|شهر|يوم|درجة|مئوية|mmHg|mg|ml|kg|cm|mm)/i;

  function scoreSentence(text, s, ctx) {
    const ws = contentWords(s);
    if (!ws.length) return -1;
    const wc = wlen(s);
    let sc = 0;
    ws.forEach(w => {
      const c = ctx.f.get(stem(w)) || 0;
      sc += (c / ctx.max) * (1 + Math.log(1 + c) * 0.35);
    });
    sc = sc / Math.sqrt(Math.max(4, ws.length));
    if (DIGIT.test(s)) sc += 0.32;                 // جملة فيها أرقام
    if (UNIT.test(s)) sc += 0.12;                  // فيها وحدة قياس
    if (DEF_PAT.test(s) && ws.length >= 3) sc += 0.26; // تعريف
    if (CUE.test(s)) sc += 0.16;                   // كلمة دالة
    const titleHits = ws.filter(w => ctx.titleStems.has(stem(w))).length;
    if (titleHits >= 2) sc += 0.18;
    else if (titleHits === 1) sc += 0.07;
    if (text === s) sc += 0.2;                     // العنوان نفسه لو جملة
    if (wc < 4) sc -= 0.45;
    if (wc > 55) sc -= 0.25;
    if (/\?$/.test(s)) sc -= 0.1;                  // أسئلة مش ملخص
    return sc;
  }

  const jaccard = (a, b) => {
    if (!a.size || !b.size) return 0;
    let inter = 0;
    a.forEach(x => { if (b.has(x)) inter++; });
    return inter / (a.size + b.size - inter);
  };

  /**
   * تلخيص استخلاصي بيغطي كل قسم.
   * بيرجّع { points, info } — info فيه تغطية الأقسام عشان الواجهة تقول للمستخدم
   * لو الملخص غطى جزء من المستند بس.
   */
  function summarizeCore(text, count) {
    const secs = sections(text);
    const allSents = [];
    secs.forEach(sec => sec.sentences.forEach((s, i) => {
      allSents.push({ s, sec: sec.index, pos: allSents.length, first: i === 0, secTitle: sec.title });
    }));

    if (!allSents.length) return { points: [], info: { total: 0, selected: 0, sections: [], dropped: [], partial: false } };
    if (allSents.length <= 3) {
      return {
        points: allSents.map(x => x.s),
        info: { total: allSents.length, selected: allSents.length, sections: secs.map(s => ({ title: s.title, total: s.sentences.length, used: s.sentences.length })), dropped: [], partial: false }
      };
    }

    const { f } = freq(text);
    const max = Math.max(1, ...f.values());
    const titleStems = new Set(contentWords(secs.map(s => s.title).join(' ') + ' ' + (secs.docTitle || '')).map(stem));
    const ctx = { f, max, titleStems };

    // تقييم كل جملة
    const scored = allSents.map((x, i) => ({
      ...x,
      i,
      score: scoreSentence(text, x.s, ctx),
      terms: new Set(contentWords(x.s).map(stem))
    })).filter(x => x.score >= 0);

    // ميزانية الجمل
    const k = Math.max(2, Math.min(allSents.length, count || Math.max(4, Math.min(14, Math.round(allSents.length * 0.22)))));

    // توزيع الميزانية على الأقسام: كل قسم له جملة واحدة على الأقل لو الميزانية تسمح
    const bySec = new Map();
    scored.forEach(x => { if (!bySec.has(x.sec)) bySec.set(x.sec, []); bySec.get(x.sec).push(x); });
    const activeSecs = [...bySec.keys()].sort((a, b) => a - b);
    const quota = new Map();
    activeSecs.forEach(sec => quota.set(sec, 0));

    let remaining = k;
    if (k >= activeSecs.length) {
      activeSecs.forEach(sec => { quota.set(sec, 1); remaining--; });
    }
    // الباقي بنسبة حجم كل قسم
    while (remaining > 0) {
      let best = null, bestVal = -1;
      activeSecs.forEach(sec => {
        const pool = bySec.get(sec);
        const used = quota.get(sec);
        if (used >= pool.length) return;
        const val = pool.length / (used + 1);
        if (val > bestVal) { bestVal = val; best = sec; }
      });
      if (best === null) break;
      quota.set(best, quota.get(best) + 1);
      remaining--;
    }

    // اختيار الجمل داخل كل قسم مع منع التكرار (MMR)
    const picked = [];
    const pickedTerms = [];
    activeSecs.forEach(sec => {
      const pool = bySec.get(sec).slice().sort((a, b) => b.score - a.score);
      const want = quota.get(sec);
      let used = 0;
      for (const cand of pool) {
        if (used >= want) break;
        const sim = Math.max(0, ...pickedTerms.map(t => jaccard(cand.terms, t)));
        if (sim > 0.62) continue; // جملة شبه مكررة
        const adjusted = cand.score - sim * 0.8;
        if (adjusted <= 0) continue;
        picked.push(cand); pickedTerms.push(cand.terms); used++;
      }
    });

    picked.sort((a, b) => a.i - b.i);
    const points = picked.map(x => x.s);

    const secInfo = secs.map(s => {
      const total = s.sentences.length;
      const used = picked.filter(p => p.sec === s.index).length;
      return { title: s.title, total, used };
    });
    const dropped = secInfo.filter(x => x.total > 0 && x.used === 0).map(x => x.title);
    const droppedSents = scored.filter(x => !picked.includes(x)).length;

    return {
      points,
      info: {
        total: allSents.length,
        selected: points.length,
        sections: secInfo,
        sectionsTotal: secInfo.filter(x => x.total > 0).length,
        sectionsUsed: secInfo.filter(x => x.total > 0 && x.used > 0).length,
        dropped,
        leftOut: droppedSents,
        partial: dropped.length > 0 || points.length < allSents.length
      }
    };
  }

  function summarize(text, count) { return summarizeDetailed(text, count).points; }

  /* ---- تعريفات ---- */
  function definitions(text) {
    const out = []; const seen = new Set();
    const add = (term, def) => {
      term = String(term).replace(/^[\-•*\d.)\s]+/, '').replace(/[«»"“”:]/g, '').trim();
      def = String(def).trim();
      const cjk = CJK_CH.test(term);
      if (cjk) term = term.replace(/[就也都才便正还又而则]+$/, '');
      if (!term || wlen(term) > (cjk ? 12 : 5) || wlen(def) < (cjk ? 6 : 3)) return;
      if (cjk && /[，,、；;。！？：:]/.test(term)) return;
      if (isStop(term) && wlen(term) <= (cjk ? 2 : 1)) return;
      const k = norm(term); if (seen.has(k)) return;
      seen.add(k); out.push({ term, def });
    };
    const CJK_BAD_START = /^[的是在和与及或对为把被从由到这那其所以个一也就都还而但]|^[\u3040-\u30FF]/;
    splitSentences(text).forEach(s => {
      let m;
      if (CJK_CH.test(s)) {
        if ((m = s.match(/^(?:所谓|所謂)?([^，。！？；：:]{2,12}?)(?:是指|指的是|被称为|被稱為|称为|稱為|叫做|定义为|定義為|是一种|是一種|是一个|是一個|是一门|是一門)(.{6,})$/))) { if (!CJK_BAD_START.test(m[1])) return add(m[1], m[2]); }
        if ((m = s.match(/^([^，。！？；：:]{2,12}?)[：:](.{6,})$/))) { if (!CJK_BAD_START.test(m[1])) return add(m[1], m[2]); }
        if ((m = s.match(/^([^，。！？；：:]{2,12}?)是(.{8,})$/))) { if (!CJK_BAD_START.test(m[1])) return add(m[1], m[2]); }
        return;
      }
      if ((m = s.match(/^(?:تعريف|مفهوم)\s+(.{2,40}?)\s*[:：]\s*(.{10,})$/))) return add(m[1], m[2]);
      if ((m = s.match(/^(.{2,45}?)\s+(?:هو|هي|هم|يعتبر|تعتبر|يعرف بأنه|تعرف بأنها|يقصد به|يقصد بها|تعني|يعني|عبارة عن|معناه|معناها)\s+(.{12,})$/))) return add(m[1], m[2]);
      if ((m = s.match(/^(.{2,40}?)\s+(?:is|are|refers to|means|is defined as|can be defined as)\s+(.{12,})$/i))) return add(m[1], m[2]);
      if ((m = s.match(/^(.{2,35}?)\s*[:：]\s+(.{12,})$/))) return add(m[1], m[2]);
    });
    return out;
  }

  /* ---- أسئلة وكروت ---- */
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const freqOf = (kws, st) => (kws.find(k => k.stem === st) || { count: 0 }).count;

  function tokensOf(s) {
    const str = String(s || '');
    const toks = [];
    if (!CJK_CH.test(str)) {
      const re = new RegExp(WORD.source, 'gu'); let m;
      while ((m = re.exec(str))) toks.push({ w: m[0], i: m.index });
      return toks;
    }
    const re = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]+|[\p{L}\p{N}_]+/gu;
    let m;
    while ((m = re.exec(str))) {
      if (!CJK_CH.test(m[0])) { toks.push({ w: m[0], i: m.index }); continue; }
      const sg = segmenter(); let done = false;
      if (sg) {
        try {
          for (const part of sg.segment(m[0])) if (part.isWordLike && part.segment.length >= 2) toks.push({ w: part.segment, i: m.index + part.index });
          done = true;
        } catch (e) { done = false; }
      }
      if (!done) for (let k = 0; k + 1 < m[0].length; k++) toks.push({ w: m[0].slice(k, k + 2), i: m.index + k });
    }
    return toks;
  }

  function questions(text, n = 10) {
    const kws = keywords(text, 40);
    const termsCJK = CJK_CH.test(text) ? definitions(text).map(d => d.term) : [];
    if (kws.length < 4) return [];
    const kwStems = new Set(kws.map(k => k.stem));
    const sents = splitSentences(text).filter(s => { const l = wlen(s); return l >= (CJK_CH.test(s) ? 12 : 6) && l <= (CJK_CH.test(s) ? 90 : 45); });
    const qs = [];
    for (const s of shuffle(sents)) {
      if (qs.length >= n) break;
      const cands = tokensOf(s).filter(t => kwStems.has(stem(t.w)) && !isStop(t.w));
      if (!cands.length) continue;
      cands.sort((a, b) => freqOf(kws, stem(b.w)) - freqOf(kws, stem(a.w)));
      const t = cands[0]; const ans = t.w; const ar = /^ال/.test(ans);
      if (CJK_CH.test(ans) && (kws.some(k => k.word.length > ans.length && k.word.indexOf(ans) >= 0) || termsCJK.some(t => t.length > ans.length && t.indexOf(ans) >= 0))) continue;
      let dis = shuffle(kws.filter(k => k.stem !== stem(ans)).map(k => k.word)).filter(w => !s.includes(w));
      const same = dis.filter(w => /^ال/.test(w) === ar);
      dis = (same.length >= 3 ? same : dis).slice(0, 3);
      if (dis.length < 3) continue;
      if (qs.length % 3 === 2) {
        const truth = Math.random() < 0.5;
        const shown = truth ? s : s.slice(0, t.i) + dis[0] + s.slice(t.i + t.w.length);
        qs.push({ type: 'tf', q: shown, a: truth, why: s });
      } else {
        qs.push({ type: 'mcq', q: s.slice(0, t.i) + '＿＿＿＿' + s.slice(t.i + t.w.length), options: shuffle([ans, ...dis]), a: ans, why: s });
      }
    }
    return qs;
  }

  /* ---- أسئلة مقالية قصيرة (إجابة نموذجية من نفس المادة) ---- */
  const WHY_AR = /\s(?:لأن|بسبب|نتيجة لـ|نتيجة ل|يؤدي إلى|يؤدى إلى|يعتمد على|بيسبب|بيؤدي لـ)\s/;
  const WHY_EN = /\s(?:because|due to|leads to|lead to|results in|result in|depends on|is caused by)\s/i;
  const WHY_ZH = /(因为|因為|由于|由於|所以|因此|导致|導致|取决于|取決於|使得|是为了|是為了)/;
  function essayQs(text, n = 4) {
    const sents = splitSentences(text).filter(s => { const l = wlen(s); return l >= 10 && l <= (CJK_CH.test(s) ? 90 : 45); });
    if (sents.length < 3) return [];
    const why = [], gen = [];
    for (const s of shuffle(sents)) {
      if (!/[。！？.!?]$/.test(s) && wlen(s) < 14) continue;
      if (CJK_CH.test(s)) {
        const mz = s.match(WHY_ZH);
        let qz = null;
        if (mz) {
          const head = s.slice(0, mz.index).trim().replace(/[，,、；;：:]$/, '');
          const tail = s.slice(mz.index + mz[0].length).trim().replace(/[。！？]$/, '');
          if ((head.match(CJK_G) || []).length >= 3 && (tail.match(CJK_G) || []).length >= 3) qz = '为什么' + head + '？';
        }
        if (qz) { if (!why.some(o => o.q === qz)) why.push({ q: qz, a: s.trim() }); continue; }
        const cut = (s.match(CJK_G) || []).length > 30 ? s.slice(0, 30) + '…' : s;
        const gz = '简要说明：' + cut.replace(/[。！？]$/, '') + '…';
        if (!gen.some(o => o.q === gz)) gen.push({ q: gz, a: s.trim() });
        continue;
      }
      const arTxt = isArabic(s);
      const m = s.match(arTxt ? WHY_AR : WHY_EN);
      let q = null;
      if (m) {
        const head = s.slice(0, m.index).trim().replace(/[،,.;:]$/, '');
        const tail = s.slice(m.index + m[0].length).trim().replace(/[.]$/, '');
        if (words(head).length >= 3 && words(tail).length >= 3) {
          q = arTxt ? `ليه ${head}؟` : `Explain why ${head.charAt(0).toLowerCase() + head.slice(1)}.`;
        }
      }
      if (q) { if (!why.some(o => o.q === q)) why.push({ q, a: s.trim() }); continue; }
      const w = s.trim().split(/\s+/);
      const short = w.slice(0, Math.min(12, w.length)).join(' ').replace(/[،,.;:]$/, '');
      const gq = arTxt ? `اشرح باختصار: ${short}…` : `Explain briefly: ${short}…`;
      if (!gen.some(o => o.q === gq)) gen.push({ q: gq, a: s.trim() });
    }
    return why.concat(gen).slice(0, n);
  }

  function essayBlock(m) {
    const list = essayQs(m && m.text, 4);
    if (!list.length) return '';
    const L = (typeof window !== 'undefined' && window.RAFEEQ_I18N) || null;
    const pick = (a, e) => (L && L.pick ? L.pick(a, e) : a);
    const num = n => (L && L.num ? L.num(n) : String(n));
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    return `<div class="card essay"><h3>${pick('أسئلة مقالية', 'Essay questions')}</h3><p class="muted small">${pick('جاوب بنفسك الأول، وبعدين افتح الإجابة النموذجية من مادتك.', 'Answer it yourself first, then open the model answer from your material.')}</p>` +
      list.map((e, i) => `<details class="esq"><summary dir="auto"><b>${num(i + 1)}.</b> ${esc(e.q)}</summary><div class="esa" dir="auto">${esc(e.a)}</div></details>`).join('') + `</div>`;
  }

  function cards(text, max = 30) {
    const defs = definitions(text).slice(0, max).map(d => ({ front: d.term, back: d.def, kind: 'def' }));
    if (defs.length >= max) return defs;
    const kwStems = new Set(keywords(text, 40).map(k => k.stem));
    const extra = [];
    summarize(text, Math.min(20, max)).forEach(s => {
      if (extra.length + defs.length >= max || wlen(s) > (CJK_CH.test(s) ? 80 : 40)) return;
      const c = tokensOf(s).filter(t => kwStems.has(stem(t.w)) && !isStop(t.w));
      if (!c.length) return;
      const t = c[0];
      extra.push({ front: s.slice(0, t.i) + '＿＿＿＿' + s.slice(t.i + t.w.length), back: t.w, kind: 'cloze' });
    });
    return defs.concat(extra).slice(0, max);
  }

  /* ---- نص مختصر للتلخيص السريع في الواجهة ---- */
  function coverageText(info) {
    if (!info || !info.total) return '';
    const parts = [];
    if (info.sectionsTotal > 1) parts.push(`بيغطي ${info.sectionsUsed} من ${info.sectionsTotal} أقسام`);
    parts.push(`${info.selected} جملة من ${info.total}`);
    return parts.join(' · ');
  }

  /* تغطية الملفات الكبيرة: لو الملخص طلع أقصر من المطلوب، نضيف جملة من كل قسم مالوش جملة */
  function fillCoverage(text, count, r) {
    try {
      const want = Math.max(4, count || 14);
      if (!r || !r.points || r.points.length >= want) return r;
      const secs = sections(text) || [];
      if (secs.length <= 1) return r;
      const have = new Set(r.points);
      const extra = [];
      const usedSecs = new Set();
      for (let i = 0; i < secs.length && r.points.length + extra.length < want; i++) {
        const list = (secs[i] && secs[i].sentences) || [];
        for (const cand of list) {
          if (have.has(cand)) continue;
          if (wlen(cand) < (CJK_CH.test(cand) ? 10 : 6)) continue;
          extra.push(cand); have.add(cand); usedSecs.add(i); break;
        }
      }
      if (!extra.length) return r;
      r.points = r.points.concat(extra);
      if (r.info) {
        r.info.selected = r.points.length;
        r.info.sectionsUsed = Math.min(r.info.sectionsTotal || secs.length, (r.info.sectionsUsed || 0) + usedSecs.size);
        r.info.leftOut = Math.max(0, (r.info.total || 0) - r.info.selected);
        r.info.partial = r.info.sectionsUsed < (r.info.sectionsTotal || secs.length);
      }
      return r;
    } catch (e) { return r; }
  }

  function summarizeDetailed(text, count) { return fillCoverage(text, count, summarizeCore(text, count)); }

  const api = {
    sentences, splitSentences, sections, keywords, summarize, summarizeDetailed, coverageText,
    definitions, questions, cards, essayQs, essayBlock, isArabic, shuffle, norm, stem, words, contentWords, isStop,
    detectLang, langOf, setLang, isCJK, wlen, tokensOf, LANG_NATIVE, LANG_AR
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.NLP = api;
})(typeof window !== 'undefined' ? window : globalThis);
/* قراءة الملفات في رفيق: PDF بنص حقيقي، و OCR بس للصفحات اللي مفيهاش نص.
   كله على الجهاز — مفيش أي طلب شبكة برّه الموقع. */
(function () {
  'use strict';

  const BASE = new URL('./', location.href).href;
  const MAX_PAGES = 60;
  const loaded = {};

  const loadScript = src => new Promise((resolve, reject) => {
    if (loaded[src]) return loaded[src].then(resolve, reject);
    loaded[src] = new Promise((res, rej) => {
      let attempt = 0;
      const tryOnce = () => {
        const s = document.createElement('script');
        s.src = attempt ? src + (src.indexOf('?') < 0 ? '?' : '&') + 'r=' + attempt + '-' + Date.now() : src;
        let done = false;
        const timer = setTimeout(() => { if (done) return; done = true; s.remove(); next(); }, 15000);
        const next = () => {
          attempt++;
          if (attempt < 3) { setTimeout(tryOnce, 500 * attempt); return; }
          delete loaded[src];
          rej(new Error('مش قادرين نحمّل ' + src + ' — اتأكد من النت وحاول تاني'));
        };
        s.onload = () => { if (done) return; done = true; clearTimeout(timer); res(); };
        s.onerror = () => { if (done) return; done = true; clearTimeout(timer); s.remove(); next(); };
        document.head.appendChild(s);
      };
      tryOnce();
    });
    loaded[src].then(resolve, reject);
  });

  async function getPdfjs() {
    if (!window.pdfjsLib) await loadScript(BASE + 'pdf.min.js');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = BASE + 'pdf.worker.min.js';
    return window.pdfjsLib;
  }

  /* OCR: العربي والإنجليزي جاهزين على الموقع. الصيني (chi_sim) ملفه مش بيتحمّل
     غير لما حد يرفع حاجة صينية فعلاً، فمفيش أي وزن زيادة على التحميل العادي. */
  const LANGS_AR = ['ara', 'eng'];
  const LANGS_ZH = ['chi_sim', 'eng'];
  const workers = {};
  let ocrProgress = null;
  function getOcr(langs) {
    const key = (langs || LANGS_AR).join('+');
    if (!workers[key]) {
      workers[key] = (async () => {
        await loadScript(BASE + 'tess.min.js');
        const w = await window.Tesseract.createWorker(key.split('+'), 1, {
          workerPath: BASE + 'tess-worker.min.js',
          corePath: BASE + 'tess-core.wasm.js',
          langPath: BASE,
          gzip: true,
          logger: m => { if (m.status === 'recognizing text' && ocrProgress) ocrProgress(m.progress); }
        });
        /* إعدادات بتفرق كتير في العربي: نحافظ على مسافات الكلمات ونستخدم تحليل صفحة كامل */
        try {
          await w.setParameters({ preserve_interword_spaces: '1', tessedit_pageseg_mode: '3', textord_heavy_nr: '1' });
        } catch (e) {}
        return w;
      })();
    }
    return workers[key];
  }

  /* ---------- تجميع النص من طبقة نص PDF ---------- */
  const AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const AR_G = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
  const RTL_STRONG = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  const countAr = s => (String(s).match(AR_G) || []).length;

  const detectTextLang = t => {
    try { return (window.NLP && window.NLP.detectLang) ? window.NLP.detectLang(t).code : ''; } catch (e) { return ''; }
  };

  const isRTLText = s => {
    const ar = countAr(s);
    const la = (String(s).match(/[A-Za-z]/g) || []).length;
    return ar > 0 && ar >= (ar + la) * 0.3;
  };

  // نجمع عناصر الصفحة في سطور أفقية
  function groupLines(items) {
    const its = (items || []).filter(it => it && typeof it.str === 'string' && it.str.length && it.transform);
    const norm = its.map(it => {
      const h = Math.abs(it.transform[3]) || it.height || 10;
      return {
        str: it.str,
        x: it.transform[4],
        y: it.transform[5],
        w: typeof it.width === 'number' ? it.width : 0,
        h,
        dir: it.dir || (RTL_STRONG.test(it.str) ? 'rtl' : 'ltr')
      };
    }).sort((a, b) => (b.y - a.y) || (a.x - b.x));

    const lines = [];
    for (const it of norm) {
      const last = lines[lines.length - 1];
      const tol = Math.max(1.6, it.h * 0.3);
      if (last && Math.abs(last.y - it.y) <= tol) {
        last.items.push(it);
        last.size = Math.max(last.size, it.h);
      } else {
        lines.push({ y: it.y, size: it.h, items: [it] });
      }
    }
    lines.forEach(l => l.items.sort((a, b) => a.x - b.x));
    return lines;
  }

  const NO_SPACE_BEFORE = /^[.,;:!?%)\]}>»\u2019\u201d،؛؟٪…]/;
  const NO_SPACE_AFTER = /[(\[{<«\u2018\u201c]$/;

  function lineText(items) {
    if (!items.length) return '';
    const its = items.slice().sort((a, b) => a.x - b.x);
    const size = its.reduce((m, it) => Math.max(m, it.h || 0), 0) || 10;
    const spaceGap = Math.max(0.9, size * 0.18);
    const AR_END = /[\u0600-\u06FF]$/, AR_START = /^[\u0600-\u06FF]/;
    const rtl = isRTLText(its.map(it => it.str).join(''));
    const seq = rtl ? its.slice().reverse() : its;
    const runs = [];
    let prevX = null, prevW = 0, pending = false;
    for (const it of seq) {
      const s = it.str;
      if (!s) continue;
      if (!s.trim()) { pending = true; prevX = it.x; prevW = it.w || 0; continue; }
      let gap = 0;
      if (prevX !== null) gap = rtl ? (prevX - (it.x + (it.w || 0))) : (it.x - (prevX + prevW));
      const last = runs.length ? runs[runs.length - 1] : null;
      const thresh = (last && !pending && AR_END.test(last.parts[last.parts.length - 1]) && AR_START.test(s)) ? Math.max(spaceGap, size * 0.45) : spaceGap;
      const space = pending || (prevX !== null && gap > thresh);
      if (prevX !== null && !space && last) last.parts.push(s);
      else runs.push({ parts: [s], space });
      pending = false;
      prevX = it.x;
      prevW = it.w || 0;
    }
    if (!runs.length) return '';
    // علامة ترقيم جاية قبل كلمة لاتينية في سطر عربي: مكانها آخر الكلمة
    const ARX = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
    for (let i = 0; i < runs.length - 1; i++) {
      const r = runs[i];
      if (r.dead || !/^[.,;:!?]+$/.test(r.parts.join(''))) continue;
      let j = i + 1;
      if (ARX.test(runs[j].parts.join(''))) continue;
      while (j + 1 < runs.length && !ARX.test(runs[j + 1].parts.join(''))) j++;
      runs[j].parts.push(r.parts.join(''));
      r.dead = true;
    }
    for (const r of runs) {
      // القلب للأسطر اللي بتتكتب من اليمين بس. سطر لاتيني أو صيني ترتيبه صح زي ما هو
      if (rtl && r.parts.length > 1 && !/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(r.parts.join(''))) r.parts.reverse();
      r.s = r.parts.join('');
    }
    const live = runs.filter(r => !r.dead);
    runs.length = 0; runs.push(...live);
    const CJKEDGE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]$|[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/;
    let out = runs[0].s;
    for (let i = 1; i < runs.length; i++) {
      // الصيني والياباني مالهمش مسافات بين الكلمات، فمنحطش مسافة جوه الجملة
      const glue = CJKEDGE.test(runs[i - 1].s) && CJKEDGE.test(runs[i].s);
      out += ((runs[i].space && !glue) ? ' ' : '') + runs[i].s;
    }
    out = out.replace(/(^|\s)\.([A-Za-z][A-Za-z0-9\-]*)/g, '$1$2.');
    out = out.replace(/\)([^()]{1,60})\(/g, '($1)');
    out = out.replace(/\.\(([^()]{1,60})\)/g, ' ($1).');
    out = out.replace(/(^|[^0-9\u0660-\u0669])%([0-9\u0660-\u0669][0-9\u0660-\u0669.,]*)/g, '$1$2%');
    out = out.replace(/([A-Za-z][A-Za-z\-]*) ?\(\s*\) ?([A-Za-z][A-Za-z\-]*)/g, '($2 $1)');
    out = out.replace(/(^|\s)\.([0-9\u0660-\u0669][0-9\u0660-\u0669.,]*)/g, '$1$2.');
    return out.replace(/[ \t]{2,}/g, ' ').trim();
  }

  function reconstruct(items) {
    const lines = groupLines(items)
      .map(l => ({ text: lineText(l.items), y: l.y, size: l.size }))
      .filter(l => l.text.length);

    // وصل الكلمات المقطوعة بشرطة في آخر السطر
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      const cur = lines[i];
      const nxt = lines[i + 1];
      if (nxt && /[A-Za-z\u0600-\u06FF][-\u2010]$/.test(cur.text) && /^[A-Za-z\u0600-\u06FF]/.test(nxt.text)) {
        // Anti-B / CD-4: الشرطة جزء من الاسم فنسيبها. كلمة مقطوعة عادية: نشيلها.
        const head = nxt.text.split(/[^A-Za-z0-9]+/)[0];
        const keep = head.length >= 1 && head.length <= 3;
        out.push({ text: (keep ? cur.text : cur.text.slice(0, -1)) + nxt.text, y: cur.y, size: cur.size });
        i++;
      } else {
        out.push({ text: cur.text, y: cur.y, size: cur.size });
      }
    }
    return mergeWrapped(out).join('\n');
  }

  const HEAD_START = /^(?:الفصل|الباب|الوحدة|الدرس|المقدمة|مقدمة|الخاتمة|الخلاصة|الملخص|ملخص|المراجع|المصادر|Chapter|Section|Unit|Lesson)\b/i;
  const CJK_ANY = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/;
  const looksHeading = l => {
    const str = String(l || '');
    if (CJK_ANY.test(str)) {
      // في الصيني السطر القصير غالبًا سطر مقطوع مكمّل، مش عنوان. العنوان له شكل معروف
      if (/^第[一二三四五六七八九十百千零〇0-9]+[章节節讲课課单元單元篇部分回]/.test(str)) return true;
      if (/^[（(]?[一二三四五六七八九十]+[）)、.．]/.test(str)) return true;
      if (/^[0-9]+[、.．]/.test(str) && str.length <= 24) return true;
      if (/[：:]$/.test(str) && str.length <= 22) return true;
      return false;
    }
    const w = (str.match(/[^\s]+/g) || []).length;
    return (w <= 7 && str.length <= 60) || HEAD_START.test(str);
  };
  const startsNewLine = t => /^[:：،.\u2022\-*\u2013\u2014]|^[\(\[]?(?:[0-9\u0660-\u0669]{1,2})[.)\-]/.test(t);

  // السطر اللي مش مكمّل جملته بيكمّل في السطر اللي بعده (لو مفيش فاصل كبير بينهم)
  function mergeWrapped(lines) {
    const out = [];
    for (const ln of lines) {
      const prev = out[out.length - 1];
      let merge = false;
      if (prev) {
        const gap = prev.y - ln.y;
        const lh = Math.max(prev.size || 10, ln.size || 10);
        // عنوان بخط أكبر من اللي بعده: مش سطر مكمّل، حتى لو مش منتهي بعلامة
        const bigger = prev.size && ln.size && prev.size > ln.size * 1.15;
        merge = !bigger
          && !/[.!?\u061F\u06D4\u2026:]$/.test(prev.text)
          && !looksHeading(prev.text)
          && !startsNewLine(ln.text)
          && gap > -lh * 0.5;
      }
      if (merge) {
        const cj = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]$/.test(prev.text) && /^[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/.test(ln.text);
        out[out.length - 1] = { text: prev.text + (cj ? '' : ' ') + ln.text, y: prev.y, size: prev.size };
      }
      else out.push({ text: ln.text, y: ln.y, size: ln.size });
    }
    return out.map(l => l.text);
  }

  /* ---------- هل النص ده كلام حقيقي ولا رموز بايظة؟ ---------- */
  function assess(raw) {
    const text = String(raw || '').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
    const chars = [...text.replace(/\s/g, '')];
    if (chars.length < 12) return { ok: false, reason: 'empty', chars: chars.length };
    let letters = 0, punct = 0, bad = 0, pua = 0, repl = 0;
    const seen = new Map();
    for (const ch of chars) {
      const cp = ch.codePointAt(0);
      seen.set(ch, (seen.get(ch) || 0) + 1);
      if (cp === 0xFFFD) { repl++; bad++; continue; }
      if ((cp >= 0xE000 && cp <= 0xF8FF) || cp >= 0xF0000) { pua++; bad++; continue; }
      if (cp < 0x20) { bad++; continue; }
      if (/[\p{L}\p{N}]/u.test(ch)) { letters++; continue; }
      if (/[.,;:!?%()\[\]\-–—\/'"«»،؛؟…+=*&*@#_~^<>|0-9]/.test(ch) || /[\u3000-\u303F\uFF00-\uFF65\u30FC\u2018\u2019\u201C\u201D]/.test(ch)) { punct++; continue; }
      bad++;
    }
    const n = chars.length;
    const letterRatio = letters / n;
    const badRatio = bad / n;
    const topShare = Math.max(...seen.values()) / n;
    const arabic = countAr(text);
    const latin = (text.match(/[A-Za-z]/g) || []).length;
    const digits = (text.match(/[0-9\u0660-\u0669\u06F0-\u06F9]/g) || []).length;
    const cjkChars = (text.match(/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/g) || []).length;
    const hasWords = (text.match(/[\p{L}]{2,}/gu) || []).length >= 2 || cjkChars >= 8;
    let ok = true, reason = '';
    if (pua + repl > Math.max(2, n * 0.02)) { ok = false; reason = 'cmap'; }
    else if (badRatio > 0.28) { ok = false; reason = 'symbols'; }
    else if (letterRatio < 0.42) { ok = false; reason = 'symbols'; }
    else if (!hasWords) { ok = false; reason = 'words'; }
    else if (topShare > 0.45 && n > 40) { ok = false; reason = 'repeat'; }
    const lang = (window.NLP && window.NLP.detectLang) ? window.NLP.detectLang(text) : null;
    return { ok, reason, chars: n, letters, arabic, latin, digits, cjk: cjkChars, letterRatio: +letterRatio.toFixed(2), badRatio: +badRatio.toFixed(2), hasWords, lang: lang ? lang.code : '' };
  }

  function clean(text) {
    return String(text || '')
      .replace(/\u00ad/g, '')
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
      .normalize('NFKC')
      /* حروف عربية بتيجي من ملفات PDF بصيغة تانية (فارسي/أردو) فبنرجّعها للعربي */
      .replace(/[\u06CC\u06D2\u0649]/g, 'ي')
      .replace(/[\u06A9]/g, 'ك')
      .replace(/[\u06BE\u06C1\u06D5\u06C0]/g, 'ه')
      .replace(/[\u06C3]/g, 'ة')
      .replace(/\u0640/g, '')
      .replace(/([\u0621-\u064A])([0-9\u0660-\u0669])/g, '$1 $2')
      .replace(/([0-9\u0660-\u0669])([\u0621-\u064A])/g, '$1 $2')
      .replace(/\u00a0/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/ ?\n ?/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/ل\s+ا(?=[\s\u060C.:!؟…]|$)/g, 'لا')
      .replace(/\u0627([\u0627\u0623\u0625\u0622])\u0644/g, (m, g) => 'ا' + 'ل' + g)
      .replace(/^[:：]\s*(?=(?:الفصل|الباب|الوحدة|الدرس)\s)/gm, '')
      .trim();
  }

  /* ---------- OCR لصفحة ---------- */
  async function renderPage(page, scale) {
    const viewport = page.getViewport({ scale: scale || 2 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d', { willReadFrequently: false });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    return canvas;
  }

  function isBlankCanvas(canvas) {
    try {
      const w = 48, h = 48;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d');
      g.drawImage(canvas, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data;
      let ink = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] < 235 || d[i + 1] < 235 || d[i + 2] < 235) ink++;
      }
      return ink / (w * h) < 0.004;
    } catch (e) { return false; }
  }

  const CJK_G = /[\u3400-\u9FFF\uF900-\uFAFF]/g;
  const countCJK = s => (String(s).match(CJK_G) || []).length;
  const countWords = s => (String(s).match(/[A-Za-z\u0600-\u06FF]/g) || []).length;
  const looksEmpty = t => countWords(t) < 12 && countCJK(t) < 8;
  // نسبة الحروف الحقيقية من الكلام — قراءة نص بلغة غلط بترجع رموز وأرقام كتير
  const letterRatio = t => {
    const s = String(t || '').replace(/\s+/g, '');
    if (!s.length) return 0;
    return ((s.match(/[A-Za-z\u0600-\u06FF\u3400-\u9FFF]/g) || []).length) / s.length;
  };

  const OCR_TIMEOUT = 120000;
  async function ocrCanvas(canvas, onProgress, langs) {
    ocrProgress = onProgress || null;
    const worker = await getOcr(langs);
    let timer = 0;
    const res = await Promise.race([
      worker.recognize(canvas),
      new Promise((_, rej) => { timer = setTimeout(() => rej(new Error('ocr-timeout')), OCR_TIMEOUT); })
    ]).finally(() => clearTimeout(timer));
    ocrProgress = null;
    return (res && res.data && res.data.text) || '';
  }

  async function ocrImage(file, onProgress, langs) {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('الصورة مش بتفتح'));
      el.src = URL.createObjectURL(file);
    });
    const max = 2400;
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return ocrCanvas(canvas, onProgress, langs);
  }

  /* أول صفحة مصوّرة في ملف مش معروف لغته: نقراها بالعربي/الإنجليزي وبالصيني
     ونختار الأحسن، وبعدها نكمّل بنفس اللغة على باقي الملف. */
  async function ocrAuto(canvas, prog) {
    const ar = clean(await ocrCanvas(canvas, prog, LANGS_AR));
    const zh = clean(await ocrCanvas(canvas, prog, LANGS_ZH));
    const cz = countCJK(zh), ca = countCJK(ar);
    return (cz >= 20 && cz > ca) ? { text: zh, zh: true } : { text: ar, zh: false };
  }

  /* ---------- قراءة PDF ---------- */
  async function readPdf(file, opts = {}) {
    const onProgress = opts.onProgress || (() => {});
    const pdfjs = await getPdfjs();
    const data = await file.arrayBuffer();
    // ملفات PDF الصينية كتير بتستخدم خطوط CID محتاجة خرائط حروف (cmaps) عشان النص يتقرا
    const doc = await pdfjs.getDocument({ data, cMapUrl: BASE + 'cmaps/', cMapPacked: true, standardFontDataUrl: BASE + 'fonts/' }).promise;
    const total = Math.min(doc.numPages, MAX_PAGES);
    const pages = [];
    const unreadable = [];
    let ocrPages = 0;
    // لو المستخدم اختار الصيني، أو النص اللي في الملف صيني، نقرا الصفحات المصوّرة بالصيني
    let zhHint = opts.lang === 'zh';
    let langKnown = !!opts.lang && opts.lang !== 'auto';

    for (let p = 1; p <= total; p++) {
      onProgress(`بنقرا صفحة ${p} من ${total}`, (p - 1) / total);
      const page = await doc.getPage(p);
      let text = '';
      let q = { ok: false };
      try {
        const content = await page.getTextContent();
        text = reconstruct(content.items);
        q = assess(text);
      } catch (e) { q = { ok: false, reason: 'read' }; }

      if (!q.ok) {
        // مفيش طبقة نص مقروءة (سكانر أو خط من غير خريطة حروف) → نقراها بالصورة
        try {
          onProgress(`صفحة ${p} من ${total}: بنقراها بالصورة`, (p - 0.5) / total);
          const canvas = await renderPage(page, 3);
          if (isBlankCanvas(canvas)) { pages.push(''); continue; }
          const prog = pr => onProgress(`صفحة ${p} من ${total}: بنقرا بالصورة ${Math.round((pr || 0) * 100)}%`, (p - 0.5 + (pr || 0) * 0.5) / total);
          let ocr;
          if (!zhHint && !langKnown) {
            onProgress(`صفحة ${p} من ${total}: بنحدد لغة الصفحة`, (p - 0.5) / total);
            const pick = await ocrAuto(canvas, prog);
            ocr = pick.text; zhHint = pick.zh; langKnown = true;
          } else {
            ocr = clean(await ocrCanvas(canvas, prog, zhHint ? LANGS_ZH : LANGS_AR));
          }
          const q2 = assess(ocr);
          if (q2.ok) { text = ocr; ocrPages++; }
          else { unreadable.push(p); text = ''; }
        } catch (e) {
          unreadable.push(p);
          text = '';
        }
      } else {
        text = clean(text);
        if (!zhHint && countCJK(text) >= 8) { zhHint = true; langKnown = true; }
      }
      pages.push(text);
    }

    const joined = pages.filter(Boolean).join('\n\n');
    const pageAt = [];
    let off = 0;
    pages.forEach((t, i) => { if (t) { pageAt.push([i + 1, off]); off += t.length + 2; } });
    return {
      text: joined,
      meta: {
        pageAt,
        pages: doc.numPages,
        readPages: total,
        truncated: doc.numPages > total,
        ocrPages,
        unreadable,
        chars: joined.length,
        lang: detectTextLang(joined),
        source: 'pdf'
      }
    };
  }

  async function readImage(file, opts = {}) {
    const onProgress = opts.onProgress || (() => {});
    onProgress('بنقرا الصورة...', 0.2);
    const prog = pr => onProgress(`بنقرا الصورة ${Math.round((pr || 0) * 100)}%`, 0.2 + (pr || 0) * 0.8);
    let text = clean(await ocrImage(file, prog, opts.lang === 'zh' ? LANGS_ZH : LANGS_AR));
    // مش بنقرا الصورة بالصيني غير لما القراءة العادية ترجع شبه فاضية،
    // عشان صور العربي والإنجليزي تفضل سريعة زي الأول.
    if ((!opts.lang || opts.lang === 'auto') && (looksEmpty(text) || letterRatio(text) < 0.62)) {
      onProgress('بنجرّب القراءة بالصيني', 0.5);
      const zh = clean(await ocrImage(file, prog, LANGS_ZH));
      if (countCJK(zh) >= 20) text = zh;
    }
    const q = assess(text);
    if (!q.ok || text.length < 10) {
      return { text: '', meta: { source: 'image', unreadable: [1], ocrPages: 1, chars: 0, pages: 1, readPages: 1, truncated: false } };
    }
    return { text, meta: { source: 'image', ocrPages: 1, unreadable: [], chars: text.length, pages: 1, readPages: 1, truncated: false, lang: detectTextLang(text) } };
  }

  /* ---------- Word و PowerPoint (فك zip + XML على الجهاز) ---------- */
  async function inflateRaw(bytes) {
    if (typeof DecompressionStream === 'undefined') throw new Error('المتصفح ده مش بيفك ضغط الملفات');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function unzip(file) {
    const buf = await file.arrayBuffer();
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let eocd = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error('الملف مش صالح');
    const count = dv.getUint16(eocd + 10, true);
    let off = dv.getUint32(eocd + 16, true);
    const entries = {};
    for (let k = 0; k < count; k++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      const nlen = dv.getUint16(off + 28, true), elen = dv.getUint16(off + 30, true), clen = dv.getUint16(off + 32, true);
      const csize = dv.getUint32(off + 20, true), lho = dv.getUint32(off + 42, true);
      const name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nlen));
      const lmethod = dv.getUint16(lho + 8, true);
      const lnlen = dv.getUint16(lho + 26, true), lelen = dv.getUint16(lho + 28, true);
      entries[name] = { method: lmethod, start: lho + 30 + lnlen + lelen, csize };
      off += 46 + nlen + elen + clen;
    }
    return { u8, entries };
  }
  async function zipText(zip, name) {
    const e = zip.entries[name]; if (!e) return '';
    const raw = zip.u8.subarray(e.start, e.start + e.csize);
    const bytes = e.method === 0 ? raw : await inflateRaw(raw);
    return new TextDecoder('utf-8').decode(bytes);
  }
  function xmlToText(xml) {
    return String(xml || '')
      .replace(/<w:p[ >]/g, '\n<w:p ').replace(/<a:p[ >]/g, '\n<a:p ').replace(/<a:br\s*\/>/g, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/[ \t]{2,}/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim();
  }
  async function readOffice(file, opts = {}) {
    const onProgress = opts.onProgress || (() => {});
    onProgress('بنفتح الملف...', 0.35);
    const zip = await unzip(file);
    const names = Object.keys(zip.entries);
    const isDoc = /\.docx$/i.test(file.name || '') || names.includes('word/document.xml');
    let text = '';
    if (isDoc) {
      text = xmlToText(await zipText(zip, 'word/document.xml'));
    } else {
      const slides = names.filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
        .sort((a, b) => (+a.match(/(\d+)/)[1]) - (+b.match(/(\d+)/)[1]));
      const parts = [];
      for (const n of slides) {
        const t = xmlToText(await zipText(zip, n));
        if (t) parts.push(`شريحة ${parts.length + 1}\n${t}`);
      }
      text = parts.join('\n\n');
    }
    const q = assess(text);
    return { text, meta: { source: isDoc ? 'docx' : 'pptx', pages: 0, readPages: 0, truncated: false, ocrPages: 0, unreadable: q.ok && text.length > 40 ? [] : [1], chars: text.length, lang: detectTextLang(text) } };
  }

  async function readFile(file, opts = {}) {
    const name = (file.name || '').toLowerCase();
    const isPdf = file.type === 'application/pdf' || /\.pdf$/.test(name);
    if (isPdf) return readPdf(file, opts);
    if (/\.(docx|pptx)$/.test(name)) return readOffice(file, opts);
    return readImage(file, opts);
  }

  window.RafeeqImport = { readFile, readPdf, readImage, reconstruct, assess, clean, MAX_PAGES };
})();
/* رفيق — تطبيق مذاكرة مجاني. إعداد Remoon Esam. كل البيانات على جهازك بس. */
(() => {
  'use strict';
  const $app = document.getElementById('app');
  const KEY = 'rafeeq.v1';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const DAY = 864e5;
  const L = window.RAFEEQ_I18N || { num: n => Number(n || 0).toLocaleString('en-US'), locale: () => 'ar-EG-u-nu-latn', lang: 'ar', pick: (a, e) => a, isArabic: () => true };
  const ar = n => L.num(n);
  const essayBlock = m => {
    try {
      const list = (window.NLP && window.NLP.essayQs) ? window.NLP.essayQs(m.text, 4) : [];
      if (!list.length) return '';
      return `<div class="card essay"><h3>أسئلة مقالية</h3><p class="muted small">جاوب بنفسك الأول، وبعدين افتح الإجابة النموذجية من مادتك.</p>` +
        list.map((e, i) => `<details class="esq"><summary dir="auto"><b>${ar(i + 1)}.</b> ${esc(e.q)}</summary><div class="esa" dir="auto">${esc(e.a)}</div></details>`).join('') + `</div>`;
    } catch (e) { return ''; }
  };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

  /* ---------- الحالة ---------- */
  let db = load();
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.materials)) {
        d.materials.forEach(m => { m.cards = Array.isArray(m.cards) ? m.cards : []; if (!m.sumLen) m.sumLen = 'med'; });
        d.days = Array.isArray(d.days) ? d.days : [];
        return d;
      }
    } catch (e) {}
    return { materials: [], plan: null, days: [], v: 2 };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { toast('المساحة على الجهاز مليانة، اعمل نسخة احتياطية وامسح حاجات قديمة'); }
  }
  /* ---------- حد الملخصات الشهري (محلي على الجهاز) ---------- */
  const QKEY = 'rafeeq.quota', QLIMIT = 20;
  const qMonth = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1); };
  function quota() {
    let q = null;
    try { q = JSON.parse(localStorage.getItem(QKEY) || 'null'); } catch (e) {}
    if (!q || typeof q.used !== 'number' || q.m !== qMonth()) {
      q = { m: qMonth(), used: 0 };
      try { localStorage.setItem(QKEY, JSON.stringify(q)); } catch (e) {}
    }
    return q;
  }
  const qLeft = () => Math.max(0, QLIMIT - quota().used);
  function qUse() { const q = quota(); q.used++; try { localStorage.setItem(QKEY, JSON.stringify(q)); } catch (e) {} return qLeft(); }
  const QCAP = () => L.lang === 'ar'
    ? 'خلصت ملخصات الشهر ده. بيتصفّر لوحده أول الشهر الجاي، والكروت والأسئلة والمراجعة شغالين عادي.'
    : 'You have used this month\'s summaries. They reset on their own next month, and cards, questions and review keep working.';
  const QLINE = () => L.lang === 'ar'
    ? `فاضل لك ${ar(qLeft())} من ${ar(QLIMIT)} ملخص الشهر ده`
    : `${qLeft()} of ${QLIMIT} summaries left this month`;

  function buzz(ms) { try { navigator.vibrate && navigator.vibrate(ms || 8); } catch (e) {} }
  function toast(t) {
    const el = document.getElementById('toast'); if (!el) return;
    el.textContent = t; el.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function mark() { const t = today(); if (!db.days.includes(t)) { db.days.push(t); save(); } }
  function streak() {
    let n = 0, t = today(); const s = new Set(db.days);
    if (!s.has(t)) t -= DAY;
    while (s.has(t)) { n++; t -= DAY; }
    return n;
  }
  const mat = id => {
    const m = db.materials.find(x => x.id === id);
    if (m && window.NLP && NLP.setLang) NLP.setLang(m.text, m.lang || 'auto');
    return m;
  };
  /* أسماء اللغات في الواجهة */
  const langLabel = code => {
    const det = { ar: 'العربي', en: 'الإنجليزي', zh: 'الصيني', ja: 'الياباني', ko: 'الكوري', ru: 'الروسي', hi: 'الهندي', th: 'التايلاندي', el: 'اليوناني', he: 'العبري', other: 'مش معروف' };
    const nat = { ar: 'العربية', en: 'English', zh: '中文', ja: '日本語', ko: '한국어', ru: 'Русский', hi: 'हिन्दी', th: 'ไทย', el: 'Ελληνικά', he: 'עברית', other: '—' };
    return L.lang === 'ar' ? (det[code] || code) : (nat[code] || code);
  };
  const LANG_CHOICES = () => [['auto', L.pick('تلقائي (من النص)', 'Auto (from the text)')], ['ar', 'العربية'], ['en', 'English'], ['zh', '中文']];
  const langSelect = (sel, attrs) => `<select class="in langsel" ${attrs || ''}>${LANG_CHOICES().map(([v, t]) => `<option value="${v}"${sel === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`;

  /* ---------- أيقونات ---------- */
  const P = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    lib: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',
    game: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10v5M5.5 12.5h5"/><circle cx="15.5" cy="11.5" r=".8"/><circle cx="18" cy="14" r=".8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    sum: '<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
    term: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    plan: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    sheet: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    party: '<path d="M4 20l5-13 8 8z"/><path d="M14 4v2M19 9h2M18 4l-1 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    print: '<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v5H7z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 16V4M8 8l4-4 4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    download: '<path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 20h14"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9a4 4 0 0 1 0 6M20 6a8 8 0 0 1 0 12"/>',
    chev: '<path d="M15 5l-7 7 7 7"/>'
  };
  const ic = (n, sz = 24) => `<svg class="svg" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  const SUP = (window.RAFEEQ_CONFIG && window.RAFEEQ_CONFIG.support) || {};
  const hasSupport = () => !!SUP.number;
  const supportCard = () => '';

  /* ---------- التخطيط ---------- */
  const TABS = [['', 'home', 'الرئيسية'], ['lib', 'lib', 'مكتبتي'], ['reviews', 'heart', 'الآراء'], ['games', 'game', 'ألعاب'], ['me', 'user', 'حسابي']];
  const nav = cur => `<nav class="nav" aria-label="التنقل">${TABS.map(([r, i, t]) => `<a href="#/${r}" class="${cur === r ? 'on' : ''}"><i>${ic(i, 22)}</i><span>${t}</span></a>`).join('')}</nav>`;
  const hero = (title, sub, back) => `<header class="hero"><div class="wrap"><div class="row">${back ? `<button class="back" data-a="back" aria-label="رجوع">${ic('chev', 20)}</button>` : `<div class="logo" aria-hidden="true">${L.pick('ر', 'R')}</div>`}<div class="htx"><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div></div></div></header>`;
  const page = (h, body, cur) => { $app.innerHTML = h + `<main class="wrap">${body}</main>` + nav(cur); window.scrollTo(0, 0); };

  const TOOLS = [
    ['summary', 'sum', 'لخّص لي', 'ملخص مرتب من مادتك', 't2'],
    ['terms', 'term', 'مصطلحات وتعريفات', 'الكلمات المهمة ومعناها', 't1'],
    ['cards', 'cards', 'كروت المراجعة', 'بتتكرر على حسب حفظك', 't4'],
    ['quiz', 'quiz', 'اختبر نفسك', 'أسئلة من المادة نفسها', 't3'],
    ['plan', 'plan', 'خطة المذاكرة', 'جدول يومي لحد الامتحان', 't6'],
    ['sheet', 'sheet', 'ورقة مراجعة', 'صفحة واحدة تتطبع', 't5']
  ];

  const empty = (icon, title, hint, cta) => `<div class="empty"><div class="big">${ic(icon, 40)}</div><b>${esc(title)}</b>${hint ? `<p>${esc(hint)}</p>` : ''}${cta || ''}</div>`;

  /* ---------- الرئيسية ---------- */
  function viewHome() {
    const n = db.materials.length;
    const due = db.materials.reduce((a, m) => a + dueCards(m).length, 0);
    const st = streak();
    page(hero('رفيق', 'ذاكر بذكاء، وكله على جهازك'),
      `<div class="quick">
        <div class="qhead"><b>ذاكرلي بسرعة</b><small>الصق أي كلام وهنطلعلك الملخص والكروت والأسئلة</small></div>
        <textarea id="qtext" placeholder="الصق درسك هنا..."></textarea>
        <button class="btn block" style="margin-top:10px" data-a="quick">يلا نذاكر</button>
      </div>
      <div class="stats">
        <div class="stat"><b>${ar(n)}</b><small>مادة</small></div>
        <div class="stat"><b>${ar(db.materials.reduce((a, m) => a + m.cards.length, 0))}</b><small>كارت</small></div>
        <div class="stat ${st ? 'hot' : ''}"><b>${ar(st)}</b><small>يوم متتالي</small></div>
      </div>
      <div class="vchip" data-rv-visits hidden></div>
      <div class="qleft${qLeft() === 0 ? ' out' : ''}">${qLeft() > 0 ? QLINE() : QCAP()}</div>
      ${due ? `<div class="card due"><div class="duetx"><b>${ar(due)} كارت مستني مراجعتك النهاردة</b><small>خد 5 دقايق وراجعهم</small></div><button class="btn sm" data-go="#/review">راجع</button></div>` : ''}
      <h2 class="sec">أدواتك</h2>
      <div class="grid">${TOOLS.map(([k, icn, t, d, c]) => `<a class="tile ${c}" href="#/tool/${k}"><span class="ic">${ic(icn, 22)}</span><span class="tt"><b>${t}</b><small>${d}</small></span></a>`).join('')}</div>
      <a class="tile t3" href="#/rec" style="margin-top:12px"><span class="ic">${ic('mic', 22)}</span><span class="tt"><b>مسجّل المحاضرات</b><small>سجّل أو حوّل ملف صوت وحمّله</small></span></a>
      <a class="tile t6" href="#/calc" style="margin-top:12px"><span class="ic">${ic('sum', 22)}</span><span class="tt"><b>${L.pick('آلة حاسبة علمية', 'Scientific calculator')}</b><small>${L.pick('sin وcos وlog وπ وأقواس وسجل', 'sin, cos, log, pi, brackets and history')}</small></span></a>
      <div class="sechead"><h2 class="sec">مواديك</h2>${n > 3 ? `<a class="link" href="#/lib">كل المواد</a>` : ''}</div>
      ${n ? db.materials.slice().reverse().slice(0, 3).map(itemM).join('') : empty('book', 'لسه مفيش مواد', 'ضيف أول مادة وابدأ تلخص وتذاكر', `<button class="btn" data-go="#/add">+ ضيف مادة</button>`)}
      <button class="btn block ghost" data-go="#/add">+ ضيف مادة جديدة</button>
      ${supportCard()}`, '');
  }

  function itemM(m) {
    const meta = [ar(m.text.length) + ' حرف', ar(m.cards.length) + ' كارت'];
    if (m.meta && m.meta.pages) meta.push(ar(m.meta.pages) + ' صفحة');
    return `<a class="item" href="#/m/${m.id}"><span class="ic">${ic('book', 20)}</span><span class="tx"><b>${esc(m.title)}</b><small>${meta.join(' · ')}</small></span><span class="chev">${ic('chev', 18)}</span></a>`;
  }

  function viewLib(q, sort) {
    q = q || ''; sort = sort || 'new';
    let list = db.materials.slice();
    if (q.trim()) {
      const t = q.trim().toLowerCase();
      list = list.filter(m => (m.title + ' ' + m.text.slice(0, 2000)).toLowerCase().includes(t));
    }
    list = sort === 'name' ? list.sort((a, b) => a.title.localeCompare(b.title, L.locale())) : list.sort((a, b) => (b.created || 0) - (a.created || 0));
    const body = db.materials.length
      ? `<div class="searchbar"><span class="sic">${ic('search', 18)}</span><input id="libq" type="search" value="${esc(q)}" placeholder="دوّر في موادك..." aria-label="بحث في المكتبة"><button class="chipbtn ${sort === 'name' ? 'on' : ''}" data-a="sortLib">${sort === 'name' ? 'أبجدي' : 'الأحدث'}</button></div>
        ${list.length ? list.map(itemM).join('') : empty('search', 'مفيش نتايج', 'جرّب كلمة تانية')}
        <button class="btn block ghost" data-go="#/add">+ ضيف مادة جديدة</button>`
      : empty('lib', 'مكتبتك فاضية', 'ضيف مادتك الأولى — نص أو PDF أو صورة', `<button class="btn" data-go="#/add">+ ضيف مادة</button>`);
    page(hero('مكتبتي', `${ar(db.materials.length)} مادة على جهازك`), body, 'lib');
  }
  /* ---------- إضافة مادة ---------- */
  let impState = null; // {busy, text, meta, msg, pct}
  function viewAdd(prefill) {
    const st = impState;
    page(hero('مادة جديدة', 'الصق أو اكتب أو ارفع ملف', true),
      `<div class="qleft${qLeft() === 0 ? ' out' : ''}">${qLeft() > 0 ? QLINE() : QCAP()}</div>
      <div class="card form">
        <label for="mt">اسم المادة</label>
        <input type="text" id="mt" placeholder="مثلاً: أحياء — فصائل الدم" value="">
        <label for="mlang">${L.pick('لغة المادة', 'Material language')}</label>
        ${langSelect('auto', 'id="mlang" aria-label="' + L.pick('لغة المادة', 'Material language') + '"')}
        <p class="muted small" style="margin:-6px 0 10px">${L.pick('سيبها «تلقائي» ورفيق يكتشف اللغة من النص. اختار اللغة لو النص مخلوط أو الكشف غلط.', 'Leave it on auto and Rafeeq detects the language from the text. Pick one if the text is mixed or detection is wrong.')}</p>
        <label for="mx">المحتوى</label>
        <textarea class="in" id="mx" placeholder="الصق الدرس هنا...">${esc(prefill || (st && st.text) || '')}</textarea>
        <div class="drop">
          <label class="filerow"><span class="ic">${ic('sheet', 20)}</span><span class="tx"><b>ملف نصي</b><small>txt أو md</small></span><input type="file" id="mf" accept=".txt,.md,text/plain" hidden></label>
          <label class="filerow"><span class="ic">${ic('book', 20)}</span><span class="tx"><b>PDF أو صورة أو Word</b><small>بنقرا الكلام من الملف</small></span><input type="file" id="mf2" accept="application/pdf,image/*,.docx,.pptx" hidden></label>
          <label class="filerow"><span class="ic">${ic('spark', 20)}</span><span class="tx"><b>صوّر صفحة</b><small>بالكاميرا</small></span><input type="file" id="mf3" accept="image/*" capture="environment" hidden></label>
        </div>
        <div id="impst" aria-live="polite">${st && st.msg ? `<div class="note ${st.error ? 'bad' : ''}">${esc(st.msg)}</div>` : ''}</div>
        <p class="muted small">الملفات بتفضل على جهازك ومبتتبعتش لأي مكان. قراءة الصور بتحتاج طباعة واضحة، وراجع النص بعد القراءة.</p>
        <button class="btn block" data-a="saveMat">احفظ وابدأ</button>
      </div>`, 'lib');

    const f = document.getElementById('mf');
    f && f.addEventListener('change', () => {
      const file = f.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        document.getElementById('mx').value = r.result;
        const t = document.getElementById('mt');
        if (!t.value) t.value = file.name.replace(/\.[^.]+$/, '');
        impState = { text: r.result, meta: { source: 'text', chars: String(r.result).length } };
      };
      r.readAsText(file);
    });

    ['mf2', 'mf3'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => { const file = el.files[0]; if (file) importFile(file); });
    });
  }

  function setImp(html) { const el = document.getElementById('impst'); if (el) el.innerHTML = html; }

  async function importFile(file) {
    if (!window.RafeeqImport) { toast('أداة القراءة لسه بتحمّل، جرّب تاني'); return; }
    /* سقف الحجم: ملف أكبر من ٢٥ ميجا بيعلّق التاب، فبنرفضه قبل ما نلمسه */
    const MAX_MB = 25;
    if (file && file.size > MAX_MB * 1024 * 1024) {
      const mb = (file.size / 1048576).toFixed(1);
      impState = { error: true, msg: L.pick(`الملف ${mb} ميجا، وأقصى حجم بنقبله ${MAX_MB} ميجا. صغّر الملف أو قسّمه على أكتر من ملف وجرّب تاني.`, `This file is ${mb} MB. The limit is ${MAX_MB} MB — compress it or split it into smaller files and try again.`) };
      setImp(`<div class="note bad">${esc(impState.msg)}</div>`);
      toast(L.pick(`أقصى حجم للملف ${MAX_MB} ميجا`, `File limit is ${MAX_MB} MB`));
      return;
    }
    const t0 = Date.now();
    setImp(`<div class="note"><div class="rowline"><span>بنفتح الملف...</span><span class="pct" id="imppct">0%</span></div><div class="prog"><i id="impbar" style="width:0%"></i></div></div>`);
    try {
      const res = await window.RafeeqImport.readFile(file, {
        onProgress: (msg, pct) => {
          setImp(`<div class="note"><div class="rowline"><span>${esc(msg)}</span><span class="pct">${Math.round((pct || 0) * 100)}%</span></div><div class="prog"><i style="width:${Math.round((pct || 0) * 100)}%"></i></div></div>`);
        }
      });
      const meta = res.meta || {};
      const text = (res.text || '').trim();
      if (!text || text.length < 10) {
        impState = { error: true, msg: meta.source === 'image'
          ? 'مقدرناش نقرا كلام واضح من الصورة. جرّب صورة أوضح وفي ضوء كويس.'
          : 'الملف ده مفيهوش نص مقروء. لو الصفحات صور، جرّب ترفعها كصور.' };
        setImp(`<div class="note bad">${esc(impState.msg)}</div>`);
        return;
      }
      const mx = document.getElementById('mx'); if (mx) mx.value = (mx.value ? mx.value + '\n\n' : '') + text;
      const mt = document.getElementById('mt');
      if (mt && !mt.value) mt.value = (file.name || '').replace(/\.[^.]+$/, '');
      impState = { text: mx ? mx.value : text, meta };

      const bits = [];
      if (meta.lang) bits.push(`${L.pick('اللغة', 'Language')}: ${langLabel(meta.lang)}`);
      if (meta.pages) bits.push(`${ar(meta.readPages || meta.pages)} صفحة`);
      if (meta.ocrPages) bits.push(`${ar(meta.ocrPages)} صفحة اتقرت بالصورة`);
      bits.push(`${ar(text.length)} حرف`);
      let warn = '';
      if (meta.unreadable && meta.unreadable.length) warn += `<div class="warn">صفحات مقدرناش نقراها: ${meta.unreadable.slice(0, 8).map(p => ar(p)).join('، ')}${meta.unreadable.length > 8 ? ' وغيرها' : ''}. النص اللي فوق ناقصها.</div>`;
      if (meta.truncated) warn += `<div class="warn">الملف ${ar(meta.pages)} صفحة، وأقصى حد عندنا ${ar(window.RafeeqImport.MAX_PAGES)} صفحة، فقرينا أول ${ar(meta.readPages)} صفحة بس.</div>`;
      if (meta.ocrPages) warn += `<div class="warn">${ar(meta.ocrPages)} صفحة اتقرت بالصورة لأن خطها مش بيسمح بقراءة النص. الحروف الإنجليزية والأرقام في الصفحات دي ممكن تطلع غلط، فراجعها.${meta.lang === 'zh' ? L.pick(' وقراءة الصيني بالصورة تقريبية، راجعها من تبويب «النص».', ' Chinese image reading is approximate, check it in the text tab.') : ''}</div>`;
      if (meta.lang === 'zh' && (meta.unreadable && meta.unreadable.length)) warn += `<div class="warn">${L.pick('فيه صفحات في الملف ده صور ومفيهاش نص، وقراءة الصور بالصيني لسه مش مدعومة. لو الملف صور، هات نسخة فيها نص.', 'Some pages are images with no text layer, and image reading does not cover Chinese yet. If the file is scanned, get a version that has text.')}</div>`;
      setImp(`<div class="note ok"><div class="rowline"><span>تمام، النص اتقرا</span><span class="pct">${Math.round((Date.now() - t0) / 1000)}s</span></div><div class="muted small">${bits.join(' · ')}</div>${warn}<div class="muted small" style="margin-top:6px">راجعه وصحّح أي غلطة قبل ما تحفظ.</div></div>`);
      mark();
    } catch (e) {
      impState = { error: true, msg: 'حصلت مشكلة: ' + (e && e.message ? e.message : e) };
      setImp(`<div class="note bad">${esc(impState.msg)}</div>`);
    }
  }

  function newMaterial(title, text, meta, lang) {
    text = String(text).trim();
    const code = lang && lang !== 'auto' ? lang : 'auto';
    NLP.setLang(text, code);
    const cards = NLP.cards(text, 40).map(c => ({ id: uid(), ...c, box: 0, due: 0 }));
    const detected = NLP.detectLang(text).code;
    const m = { id: uid(), title: title || text.slice(0, 30), text, created: Date.now(), cards, sumLen: 'med', meta: meta || null, lang: code, langDetected: detected };
    db.materials.push(m); save(); qUse(); return m;
  }

  /* ---------- المادة ---------- */
  const MTABS = [['summary', 'الملخص'], ['ask', 'اسأل المادة'], ['terms', 'المصطلحات'], ['cards', 'الكروت'], ['quiz', 'اختبار'], ['exam', 'امتحان'], ['map', 'خريطة ذهنية'], ['sheet', 'ورقة مراجعة'], ['text', 'النص']];
  let quiz = null, fc = null;

  const SUM_LEN = { short: 'قصير', med: 'متوسط', long: 'مفصل' };
  function sumCount(m) {
    const n = NLP.sentences(m.text).length;
    const f = m.sumLen === 'short' ? 0.12 : m.sumLen === 'long' ? 0.42 : 0.22;
    return Math.max(m.sumLen === 'short' ? 3 : 5, Math.min(40, Math.round(n * f)));
  }

  function coverageNote(m, info) {
    if (!info || !info.total) return '';
    const bits = [];
    if (info.sectionsTotal > 1) bits.push(`${ar(info.sectionsUsed)} من ${ar(info.sectionsTotal)} أقسام`);
    bits.push(`${ar(info.selected)} ${info.selected >= 3 && info.selected <= 10 ? 'جمل' : 'جملة'} من ${ar(info.total)}`);
    let extra = '';
    if (info.dropped && info.dropped.length) {
      const sep = L.lang === 'ar' ? '، ' : ', ';
      const more = info.dropped.length > 4 ? L.pick(' وغيرها', ' and more') : '';
      extra = `<div class="warn">${L.pick('أقسام ملهاش جمل في الملخص: ', 'Sections with no sentences in the summary: ')}${info.dropped.slice(0, 4).map(t => esc(t)).join(sep)}${more}. ${L.pick('جرّب «مفصل» أو افتح النص.', 'Try the detailed summary or open the text.')}</div>`;
    }
    let metaWarn = '';
    if (m.meta && m.meta.ocrPages) {
      metaWarn += `<div class="warn">${ar(m.meta.ocrPages)} صفحة من الملف ده اتقرت بالصورة (خطها مش بيسمح بقراءة النص)، فممكن أرقام أو حروف إنجليزية تكون غلط. راجعها من تبويب «النص».</div>`;
    }
    if (m.meta && m.meta.unreadable && m.meta.unreadable.length) {
      metaWarn = `<div class="warn">الملخص مبني على النص المقروء بس، وفيه ${ar(m.meta.unreadable.length)} صفحة مقدرناش نقراها.</div>`;
    } else if (m.meta && m.meta.truncated) {
      metaWarn = `<div class="warn">الملخص بيغطي أول ${ar(m.meta.readPages)} صفحة من ${ar(m.meta.pages)}.</div>`;
    }
    return `<div class="coverage"><span class="dot"></span><span>الملخص ده ${bits.join(' · ')}</span></div>${extra}${metaWarn}`;
  }

  function summaryText(m) {
    const d = NLP.summarizeDetailed(m.text, sumCount(m));
    return `📘 ${m.title}\n\n` + d.points.map(p => '• ' + p).join('\n') + `\n\n— من تطبيق رفيق: https://remoon.is-a.dev/rafeeq/`;
  }

  const tabsHtml = (id, tab) => `<div class="tabs" role="tablist">${MTABS.map(([k, t]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}${k === 'ask' ? ' asktab' : ''}" data-go="#/m/${id}/${k}">${k === 'ask' ? ic('spark', 14) + ' ' : ''}${t}</button>`).join('')}</div>`;
  function viewMat(id, tab) {
    const m = mat(id); if (!m) return go('#/lib');
    tab = tab || 'summary';
    if (tab === 'ask') return askPage(m, id);
    if (tab === 'exam') return examPage(m, id);
    if (tab === 'map') return mapPage(m, id);
    const tabs = tabsHtml(id, tab);
    let body = '';

    if (tab === 'summary') {
      const d = NLP.summarizeDetailed(m.text, sumCount(m));
      const pts = d.points;
      body = `<div class="card">
          <div class="cardhead"><h3>الملخص</h3><div class="seg" role="group" aria-label="طول الملخص">${Object.keys(SUM_LEN).map(k => `<button class="${m.sumLen === k ? 'on' : ''}" data-a="sumLen" data-v="${k}">${SUM_LEN[k]}</button>`).join('')}</div></div>
          ${pts.length ? pts.map(p => `<div class="pt" dir="auto">${esc(p)}</div>`).join('') : '<p class="muted">النص قصير أوي، ضيف كلام أكتر.</p>'}
          ${coverageNote(m, d.info)}
          <div class="langrow"><b>${L.pick('لغة المادة', 'Material language')}</b>${langSelect(m.lang || 'auto', `data-a="matLang" data-id="${m.id}" aria-label="${L.pick('لغة المادة', 'Material language')}"`)}<span class="muted small">${L.pick('المكتشفة', 'Detected')}: ${langLabel((m.lang && m.lang !== 'auto') ? m.lang : (NLP.detectLang(m.text).code))}</span></div>
          <div class="actions">
            <button class="btn alt sm" data-a="print">${ic('print', 16)} اطبع</button>
            <button class="btn alt sm" data-a="copySum">${ic('copy', 16)} انسخ</button>
            <button class="btn alt sm" data-a="dlSum">${ic('download', 16)} نزّل</button>
            <button class="btn alt sm" data-a="share">${ic('share', 16)} شارك</button>
            <button class="btn alt sm" data-a="docSum">${ic('download', 16)} Word</button>
            <button class="btn alt sm" data-a="speak" data-kind="sum">${ic('spark', 16)} اسمع</button>
          </div>
        </div>
        <div class="card"><h3>أهم الكلمات</h3><div class="chips">${NLP.keywords(m.text, 12).map(k => `<span class="chip" dir="auto">${esc(k.word)}</span>`).join('') || '<span class="muted">—</span>'}</div></div>`;
    } else if (tab === 'terms') {
      const d = NLP.definitions(m.text);
      body = `<div class="card"><h3>المصطلحات والتعريفات <span class="count">${ar(d.length)}</span></h3>${d.length ? d.map(x => `<div class="term" dir="auto"><b>${esc(x.term)}</b><span>${esc(x.def)}</span></div>`).join('') : '<p class="muted">مالقيناش تعريفات واضحة. الجمل اللي بتبدأ بـ «X هو...» أو «X: ...» بتبان أحسن.</p>'}</div>`;
    } else if (tab === 'cards') {
      body = viewCardsTab(m);
    } else if (tab === 'quiz') {
      body = viewQuiz(m);
    } else if (tab === 'sheet') {
      const d = NLP.definitions(m.text);
      const sum = NLP.summarizeDetailed(m.text, Math.max(4, Math.min(10, Math.round(NLP.sentences(m.text).length * 0.18))));
      body = `<div class="card sheet">
          <div class="sheethead"><h3>${esc(m.title)}</h3><small>ورقة مراجعة · رفيق</small></div>
          <b class="lbl">الخلاصة</b>${sum.points.map(p => `<div class="pt" dir="auto">${esc(p)}</div>`).join('')}
          <b class="lbl">كلمات مفتاحية</b><div class="chips">${NLP.keywords(m.text, 10).map(k => `<span class="chip" dir="auto">${esc(k.word)}</span>`).join('')}</div>
          ${d.length ? `<b class="lbl">تعريفات</b>` + d.slice(0, 8).map(x => `<div class="term" dir="auto"><b>${esc(x.term)}</b><span>${esc(x.def)}</span></div>`).join('') : ''}
        </div>
        <button class="btn block" data-a="print">${ic('print', 16)} اطبع أو احفظ PDF</button>`;
    } else {
      body = `<div class="card"><div class="cardhead"><h3>النص الأصلي</h3><small class="muted">${ar(m.text.length)} حرف</small></div><div class="rawtext" dir="auto">${esc(m.text)}</div></div>
        <button class="btn danger block" data-a="delMat" data-id="${id}">امسح المادة</button>`;
    }
    const cjkMat = NLP.isCJK(m.text);
    const wcount = NLP.wlen(m.text);
    const mins = Math.max(1, Math.round(wcount / (cjkMat ? 350 : 180)));
    const bits = [];
    if (m.meta && m.meta.pages) bits.push(`${ar(m.meta.pages)} صفحة`);
    bits.push(cjkMat ? `${ar(wcount)} ${L.pick('حرف', 'characters')}` : `${ar(wcount)} كلمة`);
    bits.push(`~${ar(mins)} دقيقة قراءة`);
    if (m.meta && m.meta.ocrPages) bits.push('قراءة بالصورة');
    const sub = bits.join(' · ');
    page(hero(m.title, sub, true), tabs + body, 'lib');
  }

  function dueCards(m) { const now = Date.now(); return m.cards.filter(c => (c.due || 0) <= now); }

  /* ---------- بنك الأخطاء: كل سؤال تغلط فيه بيتسجل، ولما تجاوبه صح بيتشال ---------- */
  const mkKey = q => String((q && q.q) || '').trim().slice(0, 140);
  function addMistake(m, q) {
    if (!m || !q || !q.q) return;
    m.mistakes = Array.isArray(m.mistakes) ? m.mistakes : [];
    const rec = { q: q.q, a: q.a, why: q.why || '', type: q.type || 'mcq', options: Array.isArray(q.options) ? q.options.slice(0, 6) : [], ts: Date.now() };
    const k = mkKey(rec), i = m.mistakes.findIndex(x => mkKey(x) === k);
    if (i >= 0) m.mistakes[i] = rec; else m.mistakes.push(rec);
    if (m.mistakes.length > 120) m.mistakes = m.mistakes.slice(m.mistakes.length - 120);
  }
  function dropMistake(m, q) {
    if (!m || !Array.isArray(m.mistakes)) return;
    const k = mkKey(q);
    m.mistakes = m.mistakes.filter(x => mkKey(x) !== k);
  }
  const nWrong = m => (m && Array.isArray(m.mistakes) ? m.mistakes.length : 0);
  function mistakesCard(m) {
    const n = nWrong(m);
    if (!n) return '';
    return `<div class="card"><div class="cardhead"><h3>${L.pick('أخطاء مستنية المراجعة', 'Mistakes to review')} <span class="count">${ar(n)}</span></h3></div>
      <p class="muted small">${L.pick('كل سؤال بتغلط فيه بيتسجل هنا، ولما تجاوبه صح بيتشال لوحده.', 'Every question you get wrong lands here, and it clears itself once you answer it right.')}</p>
      <div class="row2"><button class="btn" data-a="reviewMistakes" data-id="${m.id}">${L.pick('راجع أخطاءك', 'Review your mistakes')}</button><button class="btn alt" data-a="clearMistakes" data-id="${m.id}">${L.pick('امسح الأخطاء', 'Clear mistakes')}</button></div></div>`;
  }

  function viewCardsTab(m) {
    const due = dueCards(m);
    return `<div class="card stat-card"><div class="score">${ar(m.cards.length)}</div><div class="muted">كارت · ${ar(due.length)} مستني المراجعة</div>
      <button class="btn block" style="margin-top:14px" data-a="studyCards" data-id="${m.id}" ${m.cards.length ? '' : 'disabled'}>ابدأ المراجعة</button>
      <button class="btn alt block sm" style="margin-top:10px" data-a="dlCards" data-id="${m.id}" ${m.cards.length ? '' : 'disabled'}>${ic('download', 16)} ${L.pick('نزّل الكروت CSV (Anki / Quizlet)', 'Export cards CSV (Anki / Quizlet)')}</button></div>
      <div class="card"><h3>كل الكروت</h3><p class="muted small">كل كارت ليه مستوى من 1 لـ5. اللي بتغلط فيه بيرجع أسرع، واللي عارفه بيتباعد.</p>${m.cards.map(c => `<div class="term" dir="auto"><b>${esc(String(c.front).slice(0, 60))}</b><span>${esc(c.back)}</span><i class="lvl">${ar((c.box || 0) + 1)}</i></div>`).join('') || '<p class="muted">مفيش كروت لسه.</p>'}</div>`;
  }

  function viewStudy(id) {
    const m = id === 'all' ? { id: 'all', title: 'كل الكروت', cards: db.materials.flatMap(x => x.cards) } : mat(id);
    if (!m) return go('#/lib');
    if (!fc || fc.id !== id) {
      fc = { id, list: (id === 'all' ? m.cards.filter(c => (c.due || 0) <= Date.now()) : (dueCards(m).length ? dueCards(m) : m.cards)).slice(0, 30), i: 0, flip: false, ok: 0 };
    }
    if (!fc.list.length) return page(hero(m.title, 'مراجعة', true), empty('party', 'مفيش كروت مستنية', 'كل حاجة متحفظة، تعال بكرة', `<button class="btn" data-go="#/m/${id === 'all' ? '' : id}">رجوع</button>`), 'lib');
    const body = fc.i >= fc.list.length
      ? `<div class="card center"><div class="big">${ic('party', 52)}</div><h3>خلصت الجلسة</h3><p class="muted">حفظت ${ar(fc.ok)} من ${ar(fc.list.length)}</p><button class="btn block" data-go="#/m/${id === 'all' ? '' : id}">رجوع</button></div>`
      : (() => {
        const c = fc.list[fc.i];
        return `<div class="muted center">${ar(fc.i + 1)} / ${ar(fc.list.length)}</div><div class="prog"><i style="width:${fc.i / fc.list.length * 100}%"></i></div>
        <button class="btn alt sm" data-a="speak" data-kind="card">${ic('spark', 16)} اسمع الكارت</button>
        <div class="flash" data-a="flip"><div class="face ${fc.flip ? 'back' : ''}" dir="auto">${esc(fc.flip ? c.back : c.front)}</div></div>
        ${fc.flip ? `<div class="row2"><button class="btn danger" data-a="rate0">لسه مش حافظه</button><button class="btn" data-a="rate1">حافظه</button></div>` : `<button class="btn alt block" data-a="flip">اقلب الكارت</button>`}`;
      })();
    page(hero(m.title, 'مراجعة', true), body, 'lib');
  }

  function viewQuiz(m) {
    if (!quiz || quiz.id !== m.id) return `<div class="card center"><div class="big">${ic('quiz', 44)}</div><h3>اختبر نفسك</h3><p class="muted">أسئلة بتتعمل من مادتك، وكل مرة مختلفة.</p><button class="btn block" data-a="startQuiz" data-id="${m.id}">ابدأ اختبار 10 أسئلة</button></div>` + mistakesCard(m) + essayBlock(m);
    if (!quiz.qs.length) return `<div class="card center"><p>المادة قصيرة أو مش كفاية لأسئلة. ضيف نص أطول.</p></div>`;
    if (quiz.i >= quiz.qs.length) {
      const pct = quiz.ok / quiz.qs.length;
      const nw = nWrong(m);
      return `<div class="card center"><div class="score">${ar(quiz.ok)}/${ar(quiz.qs.length)}</div><p>${pct >= .8 ? 'برافو عليك!' : pct >= .5 ? 'كويس، كمّل مراجعة.' : 'محتاج مراجعة تانية، ولا يهمك.'}</p><button class="btn block" data-a="startQuiz" data-id="${m.id}">اختبار جديد</button>${nw ? `<button class="btn alt block" style="margin-top:10px" data-a="reviewMistakes" data-id="${m.id}">${L.pick('راجع أخطاءك', 'Review your mistakes')} (${ar(nw)})</button>` : ''}</div>` + essayBlock(m);
    }
    const q = quiz.qs[quiz.i];
    const opts = q.type === 'mcq' ? q.options : [true, false];
    return `<div class="muted center">سؤال ${ar(quiz.i + 1)} من ${ar(quiz.qs.length)}</div><div class="prog"><i style="width:${quiz.i / quiz.qs.length * 100}%"></i></div>
      <div class="card"><b class="lbl">${q.type === 'tf' ? 'صح ولا غلط؟' : 'كمّل الجملة'}</b><p class="qtext" dir="auto">${esc(q.q)}</p>
      ${opts.map((o, k) => { let cls = ''; if (quiz.pick !== null) { if (o === q.a) cls = 'ok'; else if (k === quiz.pick) cls = 'bad'; } return `<button class="opt ${cls}" dir="auto" data-a="pick" data-k="${k}" ${quiz.pick !== null ? 'disabled' : ''}>${q.type === 'tf' ? (o ? 'صح' : 'غلط') : esc(o)}</button>`; }).join('')}
      ${quiz.pick !== null ? `<div class="pt" dir="auto">${q.type === 'tf' && !q.a ? 'الجملة الصح: ' : ''}${esc(q.why)}</div><button class="btn block" style="margin-top:10px" data-a="nextQ">${quiz.i + 1 >= quiz.qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</button>` : ''}</div>`;
  }

  /* ---------- الآلة الحاسبة العلمية جوه رفيق ---------- */
  function viewCalc() {
    const t = L.pick('آلة حاسبة علمية', 'Calculator');
    const sub = L.pick('sin وcos وlog وπ وأقواس وسجل — بتتحسب على جهازك', 'sin, cos, log, π, brackets and history');
    const b = (ins, cls, label, txt) => `<button type="button" class="k ${cls}" data-ins="${ins}" aria-label="${label}">${txt}</button>`;
    page(hero(t, sub, true).replace('class="hero"', 'class="hero calc-hero"'),
      `<div class="calcpad" id="calcpad" dir="rtl">
        <div class="disp">
          <div class="disptop"><span class="mflag" id="mflag" hidden aria-label="في رقم في الذاكرة">M</span><button type="button" class="copybtn" id="copyBtn" aria-label="انسخ الناتج">نسخ</button></div>
          <div class="expr" id="expr" dir="ltr">0</div>
          <div class="res" id="res" dir="ltr" aria-live="polite" aria-atomic="true">0</div>
        </div>
        <div class="modebar">
          <button type="button" class="mode on" id="degBtn" aria-pressed="true">DEG</button>
          <button type="button" class="mode" id="radBtn" aria-pressed="false">RAD</button>
          <button type="button" class="mode" id="histBtn" aria-expanded="false" aria-controls="histPanel">السجل</button>
        </div>
        <div class="pad sci" role="group" aria-label="الدوال">
          ${b('sin(', 'fn', 'sin', 'sin')}${b('cos(', 'fn', 'cos', 'cos')}${b('tan(', 'fn', 'tan', 'tan')}
          ${b('log(', 'fn', 'لوغاريتم أساس 10', 'log')}${b('√', 'fn', 'جذر', '√')}${b('π', 'fn', 'باي', 'π')}
          ${b('^', 'fn', 'أس', 'x^y')}${b('(', 'fn', 'قوس فتح', '(')}${b(')', 'fn', 'قوس قفل', ')')}
          <button type="button" class="k fn mem" data-act="mplus" aria-label="ضيف للذاكرة">M+</button>
          <button type="button" class="k fn mem" data-act="mminus" aria-label="اطرح من الذاكرة">M−</button>
          <button type="button" class="k fn mem" data-act="mr" aria-label="هات اللي في الذاكرة">MR</button>
          <button type="button" class="k fn mem" data-act="ans" aria-label="آخر ناتج">Ans</button>
        </div>
        <div class="pad main" role="group" aria-label="الأرقام">
          <button type="button" class="k clr" data-act="clear">C</button>
          <button type="button" class="k" data-act="back" aria-label="امسح آخر رقم">⌫</button>
          ${b('%', 'op', 'نسبة', '%')}${b('÷', 'op', 'قسمة', '÷')}
          ${b('7', '', '7', '7')}${b('8', '', '8', '8')}${b('9', '', '9', '9')}${b('×', 'op', 'ضرب', '×')}
          ${b('4', '', '4', '4')}${b('5', '', '5', '5')}${b('6', '', '6', '6')}${b('−', 'op', 'طرح', '−')}
          ${b('1', '', '1', '1')}${b('2', '', '2', '2')}${b('3', '', '3', '3')}${b('+', 'op', 'جمع', '+')}
          ${b('0', '', '0', '0')}${b('.', '', 'نقطة عشرية', '.')}<button type="button" class="k eq" data-act="eq" aria-label="يساوي">=</button>
        </div>
        <section class="hist" id="histPanel" hidden aria-label="سجل العمليات">
          <div class="hh"><b>آخر العمليات</b><button type="button" id="clearHist">مسح السجل</button></div>
          <ul id="histList"></ul>
          <p class="empty" id="histEmpty">لسه مفيش عمليات.</p>
        </section>
      </div>`, '');
    if (window.initCalcView) window.initCalcView();
  }

  function viewTool(name) {
    if (name === 'plan') return go('#/plan');
    if (name === 'games') return go('#/games');
    const t = TOOLS.find(x => x[0] === name); if (!t) return go('#/');
    page(hero(t[2], 'اختار المادة', true), db.materials.length
      ? db.materials.map(m => `<a class="item" href="#/m/${m.id}/${name}"><span class="ic">${ic(t[1], 20)}</span><span class="tx"><b>${esc(m.title)}</b><small>${t[3]}</small></span><span class="chev">${ic('chev', 18)}</span></a>`).join('')
      : empty('book', 'ضيف مادة الأول', 'بعد ما تضيف مادتك هنشتغل عليها', `<button class="btn" data-go="#/add">+ ضيف مادة</button>`), '');
  }

  function viewReview() { fc = null; viewStudy('all'); }
  /* ---------- الخطة ---------- */
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  function rate(card, good) {
    card.box = good ? Math.min(5, (card.box || 0) + 1) : 0;
    card.due = good ? today() + BOX_DAYS[card.box] * DAY : Date.now();
  }

  function viewPlan() {
    const p = db.plan;
    if (!db.materials.length) return page(hero('خطة المذاكرة', '', true), empty('plan', 'ضيف مادة الأول', 'بعدها نعمل لك خطة يومية لحد الامتحان', `<button class="btn" data-go="#/add">+ ضيف مادة</button>`), '');
    const tom = new Date(Date.now() + 7 * DAY).toISOString().slice(0, 10);
    const form = `<div class="card form"><h3>${p ? 'عدّل الخطة' : 'اعمل خطتك'}</h3>
      <label>المواد اللي هتذاكرها</label>
      ${db.materials.map(m => `<label class="check"><input type="checkbox" class="pm" value="${m.id}" ${!p || p.ids.includes(m.id) ? 'checked' : ''}> <span>${esc(m.title)}</span></label>`).join('')}
      <label for="pd" style="margin-top:10px">تاريخ الامتحان</label><input type="date" id="pd" value="${p ? p.exam : tom}" min="${new Date().toISOString().slice(0, 10)}">
      <label for="ph">ساعات المذاكرة في اليوم</label><input type="number" id="ph" min="0.5" max="12" step="0.5" value="${p ? p.hours : 2}">
      <button class="btn block" data-a="makePlan">${p ? 'اعمل الخطة من جديد' : 'اعمل الخطة'}</button></div>`;
    let list = '';
    if (p) {
      const done = p.days.reduce((a, d) => a + d.tasks.filter(t => t.done).length, 0);
      const all = p.days.reduce((a, d) => a + d.tasks.length, 0);
      list = `<div class="card"><div class="cardhead"><h3>خطتك</h3><small class="muted">${ar(done)} من ${ar(all)} خلصت</small></div><div class="prog"><i style="width:${all ? done / all * 100 : 0}%"></i></div>
        ${p.days.map((d, di) => `<div class="dayblock"><b>اليوم ${ar(di + 1)}</b> <span class="muted">${new Date(d.date).toLocaleDateString(L.locale(), { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        ${d.tasks.map((t, ti) => `<label class="day ${t.done ? 'dn' : ''}"><input type="checkbox" data-a="tick" data-d="${di}" data-t="${ti}" ${t.done ? 'checked' : ''}><span class="t">${esc(t.text)}</span></label>`).join('')}</div>`).join('')}</div>`;
    }
    page(hero('خطة المذاكرة', 'جدول يومي لحد الامتحان', true), list + form, '');
  }

  function buildPlan(ids, exam, hours) {
    const start = today(), end = new Date(exam + 'T00:00:00').getTime();
    let n = Math.max(1, Math.round((end - start) / DAY));
    n = Math.min(n, 60);
    const study = Math.max(1, Math.round(n * (n > 3 ? 0.75 : 0.5)));
    const chunks = [];
    ids.forEach(id => {
      const m = mat(id); if (!m) return;
      const ss = NLP.sentences(m.text);
      const per = Math.max(8, Math.round(hours * 25));
      for (let i = 0; i < ss.length; i += per) chunks.push({ m, from: i + 1, to: Math.min(ss.length, i + per), total: ss.length });
      if (!ss.length) chunks.push({ m, from: 0, to: 0, total: 0 });
    });
    const days = [];
    for (let d = 0; d < n; d++) {
      const tasks = [];
      if (d < study) {
        const a = Math.floor(chunks.length * d / study), b = Math.floor(chunks.length * (d + 1) / study);
        chunks.slice(a, Math.max(b, a)).forEach(c => tasks.push({ text: `ذاكر «${c.m.title}» (الجمل ${c.from}–${c.to} من ${c.total})`, done: false }));
        if (!tasks.length && chunks.length) { const c = chunks[Math.min(chunks.length - 1, a)]; tasks.push({ text: `كمّل مذاكرة «${c.m.title}»`, done: false }); }
        tasks.push({ text: 'راجع كروت اليوم', done: false });
      } else {
        ids.forEach(id => { const m = mat(id); if (m) tasks.push({ text: `اعمل اختبار في «${m.title}»`, done: false }); });
        tasks.push({ text: 'راجع الكروت اللي لسه مش حافظها', done: false });
      }
      days.push({ date: start + d * DAY, tasks });
    }
    return { ids, exam, hours, days };
  }

  /* ---------- الألعاب ---------- */
  let memo = null, tm = null;
  function viewGames() {
    page(hero('ألعاب الذاكرة', 'العب وثبّت معلوماتك', true),
      `<div class="card"><h3>لاقي الزوج</h3><p class="muted">وصّل المصطلح بمعناه، الكروت بتتعمل من مادتك.</p>
      ${db.materials.filter(m => m.cards.some(c => c.kind === 'def')).map(m => `<button class="item" style="width:100%;font:inherit" data-a="startMemo" data-id="${m.id}"><span class="ic">${ic('cards', 20)}</span><span class="tx"><b>${esc(m.title)}</b></span><span class="chev">${ic('chev', 18)}</span></button>`).join('') || '<p class="muted">محتاج مادة فيها تعريفات (جمل زي «X هو ...» أو «X: ...»).</p>'}</div>
      <div class="card center"><h3>تايمر التركيز</h3><div class="timer" id="tmv">25:00</div><div class="row2"><button class="btn" data-a="tStart">ابدأ 25 دقيقة</button><button class="btn alt" data-a="tStop">وقّف</button></div><p class="muted">25 دقيقة تركيز وبعدها 5 راحة.</p></div>`, 'games');
    tick();
  }
  function tick() {
    const el = document.getElementById('tmv'); if (!el) return;
    const s = tm ? Math.max(0, Math.round((tm - Date.now()) / 1000)) : 1500;
    el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    if (tm && s === 0) {
      tm = null; mark(); toast('خلص الوقت! خد راحة 5 دقايق');
      try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
    } else if (tm) setTimeout(tick, 500);
  }
  function viewMemo() {
    if (!memo) return go('#/games');
    page(hero('لاقي الزوج', `محاولات: ${ar(memo.tries)}`, true),
      `<div class="mem">${memo.cards.map((c, i) => `<button class="${c.done ? 'done' : c.up ? 'up' : ''}" data-a="flipM" data-i="${i}">${c.done || c.up ? esc(c.t) : '؟'}</button>`).join('')}</div>
      ${memo.cards.every(c => c.done) ? `<div class="card center" style="margin-top:12px"><h3>كسبت في ${ar(memo.tries)} محاولة</h3><button class="btn block" data-a="startMemo" data-id="${memo.id}">العب تاني</button></div>` : ''}`, 'games');
  }

  /* ---------- الآراء ---------- */
  function viewReviews() {
    page(hero('رأيك في الموقع', 'إيه اللي عجبك وإيه اللي محتاج تعديل'),
      `<div id="rvApp"><div class="rv-skel"></div></div>`, 'reviews');
    try { window.RAFEEQ_REVIEWS.mount(document.getElementById('rvApp')); } catch (e) {}
  }
  function viewAdmin() {
    page(hero('لوحة الآراء', 'موافقة على آراء الزوار قبل النشر'),
      `<div id="rvAdmin"><div class="rv-skel"></div></div>`, '');
    try { window.RAFEEQ_REVIEWS.mountAdmin(document.getElementById('rvAdmin')); } catch (e) {}
  }

  /* ---------- حسابي ---------- */
  function viewMe() {
    const total = db.materials.length, cards = db.materials.reduce((a, m) => a + m.cards.length, 0);
    const st = db.stats || { q: 0, c: 0 };
    const acc = st.q ? Math.round(st.c / st.q * 100) : 0;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    page(hero('حسابي', 'بياناتك عندك انت بس'),
      `<div class="stats"><div class="stat"><b>${ar(streak())}</b><small>يوم متتالي</small></div><div class="stat"><b>${ar(cards)}</b><small>كارت</small></div><div class="stat"><b>${ar(total)}</b><small>مادة</small></div></div>
      <div class="card"><h3>إحصائياتك</h3><div class="stats"><div class="stat"><b>${ar(db.materials.length)}</b><small>مادة</small></div><div class="stat"><b>${ar(cards)}</b><small>كارت</small></div><div class="stat"><b>${ar(acc)}%</b><small>دقة الاختبارات</small></div><div class="stat"><b>${ar(streak())}</b><small>يوم متتالي</small></div></div><p class="muted small">عدد الأسئلة اللي جاوبتها: ${ar(st.q)} · صح ${ar(st.c)}</p></div>
      <div class="card"><div class="cardhead"><h3>الشكل</h3><button class="chipbtn" data-a="theme">${dark ? 'نهاري' : 'ليلي'}</button></div><p class="muted small">بيفضل زي ما اخترته في كل مرة تفتح التطبيق.</p></div>
      <div class="card"><h3>صوت الشرح</h3><p class="muted small">صوت «اسمع الشرح» في اسأل المادة. بنختار أول صوت عربي راجل على جهازك، وكل حاجة بتتقرا من الجهاز نفسه.</p>
        <select class="langsel" id="voicesel" aria-label="صوت الشرح">${askVoiceOptions()}</select>
        <div class="askrow" style="margin-top:12px; align-items:center">
          <label class="muted small" for="spd" style="flex:0 0 auto">سرعة القراءة</label>
          <input id="spd" type="range" min="0.8" max="1.6" step="0.05" value="${askSpeed()}" style="flex:1 1 auto">
          <b id="spdv" style="flex:0 0 auto; font-size:13px">${askSpeed().toFixed(2)}x</b>
        </div>
        <p class="muted small" id="voicehint">${askVoiceHint()}</p>
      </div>
      <div class="card"><h3>النسخة الاحتياطية</h3><p class="muted">كل حاجة متخزنة على موبايلك. لو هتغير الموبايل أو تمسح المتصفح، خد نسخة الأول.</p><div class="row2"><button class="btn alt" data-a="export">حفظ نسخة</button><button class="btn alt" data-a="import">استرجاع نسخة</button></div><input type="file" id="imp" accept="application/json" hidden></div>
      <div class="card"><h3>عن رفيق</h3><p>تطبيق مذاكرة مجاني للكل. بيلخص ويعمل كروت وأسئلة وخطة، وكله شغال على جهازك من غير حساب. موادك مش بتتبعت لأي مكان، ما عدا حاجة واحدة: لما تسأل في «اسأل المادة» سؤالك ومقتطفات من مادتك بيتبعتوا للسيرفر عشان يجهّز الجواب، ومش بيتحفظوا ولا بيتسجلوا.</p><p class="muted small">التلخيص والأسئلة بتتعمل بطرق تحليل نص على الجهاز، فالنتيجة بتبقى أحسن مع النصوص الواضحة والمرتبة.</p></div>
      ${supportCard()}
      <button class="btn danger block" data-a="wipe">امسح كل البيانات</button>`, 'me');
    if ('speechSynthesis' in window) {
      const refreshVoices = () => {
        const sel = document.getElementById('voicesel');
        if (!sel) return;
        sel.innerHTML = askVoiceOptions();
        const hint = document.getElementById('voicehint');
        if (hint) hint.textContent = askVoiceHint();
      };
      try { speechSynthesis.addEventListener('voiceschanged', refreshVoices, { once: true }); } catch (e) {}
      askVoicesReady(1500).then(refreshVoices);
    }
    const imp = document.getElementById('imp');
    imp && imp.addEventListener('change', () => {
      const f = imp.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d.materials) throw 0;
          db = d; db.days = db.days || []; save(); toast('اتسترجعت النسخة'); route();
        } catch (e) { toast('الملف ده مش نسخة من رفيق'); }
      };
      r.readAsText(f);
    });
  }

  function viewSupport() {
    if (!hasSupport()) return go('#/');
    const row = (label, v) => v ? `<div class="pay"><div><small>${label}</small><b dir="ltr">${esc(v)}</b></div><button class="btn alt sm" data-a="copyPay" data-v="${esc(v)}">انسخ</button></div>` : '';
    page(hero('رفيق', 'عن التطبيق', true),
      `<div class="card center"><div class="big" style="color:var(--p2)">${ic('heart', 44)}</div><h3>شكراً إنك هنا</h3>
      <p>رفيق مجاني وهيفضل مجاني لكل الطلبة. مفيش إعلانات ومفيش اشتراكات، وكل حاجة شغالة على موبايلك.</p>
      <p>لو حبيت تساهم في إنه يكمل ويتطور، تقدر تبعت أي مبلغ على قدّك. ولو مش عايز، كمّل مذاكرة وانت مبسوط، ومفيش حاجة هتتغير.</p></div>
      <div class="card"><h3>طرق الدعم</h3>${row(SUP.label || 'إنستاباي وأورنج كاش', SUP.number)}<p class="muted small">التحويل بيتم من تطبيق البنك أو المحفظة اللي عندك مباشرة. رفيق مبيستلمش فلوس ومبيحفظش أي بيانات دفع.</p></div>`, 'me');
  }

  /* ---------- الأحداث ---------- */
  let libSort = 'new', libQuery = '', libTimer = 0;

  function go(h) { if (location.hash === h) route(); else location.hash = h; }

  document.addEventListener('change', e => {
    if (e.target && e.target.id === 'voicesel') { askSetVoice(e.target.value); toast('اتحفظ'); return; }
    if (e.target && e.target.id === 'spd') { askSetSpeed(e.target.value); const l = document.getElementById('spdv'); if (l) l.textContent = (+e.target.value).toFixed(2) + 'x'; return; }
    const el = e.target.closest('[data-a="matLang"]');
    if (!el) return;
    const m = mat(el.dataset.id); if (!m) return;
    m.lang = el.value || 'auto';
    NLP.setLang(m.text, m.lang);
    m.cards = NLP.cards(m.text, 40).map(c => ({ id: uid(), ...c, box: 0, due: 0 }));
    save(); toast(L.pick('اتغيرت لغة المادة', 'Material language changed')); route();
  });

  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); return go(g.dataset.go); }
    const el = e.target.closest('[data-a]'); if (!el) return;
    const a = el.dataset.a, id = el.dataset.id;
    const h = location.hash.replace(/^#\//, '').split('/');

    if (a === 'back') { if (history.length > 1) history.back(); else go('#/'); }
    else if (a === 'quick') { const t = document.getElementById('qtext').value.trim(); if (t.length < 40) return toast('الصق كلام أطول شوية'); if (qLeft() <= 0) return toast(QCAP()); viewAdd(t); }
    else if (a === 'saveMat') {
      const t = document.getElementById('mx').value;
      if (t.trim().length < 40) return toast('النص قصير، ضيف كلام أكتر');
      if (qLeft() <= 0) return toast(QCAP());
      const meta = impState && impState.meta ? impState.meta : null;
      const ml = document.getElementById('mlang');
      const m = newMaterial(document.getElementById('mt').value.trim(), t, meta, ml ? ml.value : 'auto');
      impState = null; mark(); buzz(12); toast('اتحفظت'); go('#/m/' + m.id);
    }
    else if (a === 'sumLen') {
      const m = mat(h[1]); if (!m) return;
      m.sumLen = el.dataset.v; save(); route();
    }
    else if (a === 'print') window.print();
    else if (a === 'dlMap') { const m = mat(h[1]); if (m) dlMap(m, el.dataset.v); }
    else if (a === 'recStart') recStart();
    else if (a === 'recStop') { if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); }
    else if (a === 'recDl') recDl(el.dataset.v);
    else if (a === 'recSaveOut') { if (REC.out) dlBlob(REC.out.blob, REC.out.name); }
    else if (a === 'recClear') { if (REC.url) URL.revokeObjectURL(REC.url); REC.blob = null; REC.buf = null; REC.url = ''; REC.out = null; REC.busy = ''; recUI(); }
    else if (a === 'copySum') { const m = mat(h[1]); navigator.clipboard && navigator.clipboard.writeText(NLP.summarize(m.text, sumCount(m)).join('\n')).then(() => toast('اتنسخ'), () => toast('مقدرناش ننسخ')); }
    else if (a === 'dlSum') {
      const m = mat(h[1]);
      const b = new Blob([summaryText(m)], { type: 'text/plain;charset=utf-8' });
      const u = document.createElement('a'); u.href = URL.createObjectURL(b); u.download = (m.title || 'ملخص').replace(/[\\/:*?"<>|]/g, '-') + ' - ملخص.txt'; u.click();
      setTimeout(() => URL.revokeObjectURL(u.href), 4000);
      toast('اتنزّل');
    }
    else if (a === 'share') {
      const m = mat(h[1]);
      const text = summaryText(m);
      if (navigator.share) navigator.share({ title: m.title, text }).catch(() => {});
      else { navigator.clipboard && navigator.clipboard.writeText(text); toast('اتنسخ، الصقه في أي مكان'); }
    }
    else if (a === 'delMat') { if (confirm('تمسح المادة دي؟')) { db.materials = db.materials.filter(m => m.id !== id); save(); go('#/lib'); } }
    else if (a === 'studyCards') { fc = null; go('#/study/' + id); }
    else if (a === 'flip') { fc.flip = !fc.flip; route(); }
    else if (a === 'rate0' || a === 'rate1') { const c = fc.list[fc.i]; rate(c, a === 'rate1'); if (a === 'rate1') fc.ok++; fc.i++; fc.flip = false; mark(); save(); route(); }
    else if (a === 'askGo') { const m = mat(h[1]); const box = document.getElementById('askq'); if (m) askRun(m, box ? box.value : ''); }
    else if (a === 'askPick') { const m = mat(h[1]); if (m) askRun(m, el.dataset.q || ''); }
    else if (a === 'askRetry') { const m = mat(h[1]); if (m && askState) askRun(m, askState.lastQ || askState.q, askState.prev, askState.prevQ); }
    else if (a === 'askSay') { if (askState && askState.a) askSay(askState.a); }
    else if (a === 'askFollow') {
      const m = mat(h[1]); if (!m || !askState) return;
      const k = el.dataset.k;
      const ask = L.lang === 'en'
        ? ({ simpler: 'Explain it more simply, in plain words, using the same material.', example: 'Give a concrete example from the same material.', why: 'Explain why in more detail: the cause and the effect.' }[k] || '')
        : ({ simpler: 'بسّط الشرح أكتر، بالعامية، وبمثال بسيط من نفس المادة.', example: 'اديني مثال عملي من نفس المادة يوضح الفكرة.', why: 'اشرح «ليه» بالتفصيل: إيه السبب وإيه النتيجة.' }[k] || '');
      if (ask) askRun(m, ask, askState.a, askState.q);
    }
    else if (a === 'speak') { const m = mat(h[1]); speak(el.dataset.kind === 'card' ? (fc && fc.list && fc.list[fc.i] ? (fc.flip ? fc.list[fc.i].back : fc.list[fc.i].front) : '') : (m ? summaryText(m) : '')); }
    else if (a === 'speakStop') { try { speechSynthesis.cancel(); } catch (e) {} toast('اتوقف'); }
    else if (a === 'docSum') { const m = mat(h[1]); if (m) exportWord(m); }
    else if (a === 'examStart') {
      const m = mat(h[1]); if (!m) return;
      const n = Math.max(3, Math.min(30, +(document.getElementById('exn') || {}).value || 10));
      const mins = Math.max(1, Math.min(120, +(document.getElementById('exm') || {}).value || 10));
      const qs = NLP.questions(m.text, n);
      if (!qs.length) return toast('المادة قصيرة، محتاجة نص أطول');
      exam = { id: h[1], qs, i: 0, ok: 0, pick: null, wrong: [], endAt: Date.now() + mins * 60000, mins };
      startExamClock(); mark(); route();
    }
    else if (a === 'examPick') {
      if (!exam || exam.pick !== null) return;
      const q = exam.qs[exam.i]; const opts = q.type === 'mcq' ? q.options : [true, false];
      exam.pick = +el.dataset.k;
      const right = opts[exam.pick] === q.a;
      if (right) exam.ok++; else exam.wrong.push({ q: q.q, a: q.type === 'tf' ? (q.a ? 'صح' : 'غلط') : q.a, why: q.why });
      db.stats = db.stats || { q: 0, c: 0 }; db.stats.q++; if (right) db.stats.c++;
      const em = mat(exam.id); if (right) dropMistake(em, q); else addMistake(em, q);
      save();
      route();
    }
    else if (a === 'examNext') { if (exam) { exam.i++; exam.pick = null; } route(); }
    else if (a === 'startQuiz') { const m = mat(id); quiz = { id, qs: NLP.questions(m.text, 10), i: 0, ok: 0, pick: null }; mark(); route(); }
    else if (a === 'pick') {
      const q = quiz.qs[quiz.i], opts = q.type === 'mcq' ? q.options : [true, false];
      quiz.pick = +el.dataset.k;
      const right = opts[quiz.pick] === q.a;
      if (right) quiz.ok++;
      db.stats = db.stats || { q: 0, c: 0 }; db.stats.q++; if (right) db.stats.c++;
      const mm = mat(quiz.id); if (right) dropMistake(mm, q); else addMistake(mm, q);
      save(); route();
    }
    else if (a === 'reviewMistakes') {
      const m = mat(id); if (!m) return;
      const list = (m.mistakes || []).map(x => ({ q: x.q, a: x.a, why: x.why || '', type: x.type || 'mcq', options: Array.isArray(x.options) ? x.options : [] }));
      if (!list.length) return toast(L.pick('مفيش أخطاء مسجلة', 'No mistakes saved'));
      quiz = { id, qs: NLP.shuffle(list).slice(0, 20), i: 0, ok: 0, pick: null, fromMistakes: true };
      route();
    }
    else if (a === 'clearMistakes') {
      const m = mat(id); if (!m) return;
      m.mistakes = []; save(); toast(L.pick('اتمسحت', 'Cleared')); route();
    }
    else if (a === 'dlCards') {
      const m = mat(id); if (!m || !m.cards.length) return toast(L.pick('مفيش كروت', 'No cards'));
      const cell = s => '"' + String(s == null ? '' : s).replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"';
      const rows = m.cards.map(c => cell(c.front) + ',' + cell(c.back));
      dlBlob(new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' }), (m.title || 'cards').replace(/[\\/:*?"<>|]/g, '-') + ' - cards.csv');
      toast(L.pick('اتنزّل', 'Downloaded'));
    }
    else if (a === 'nextQ') { quiz.i++; quiz.pick = null; route(); }
    else if (a === 'makePlan') {
      const ids = [...document.querySelectorAll('.pm:checked')].map(x => x.value);
      const exam = document.getElementById('pd').value;
      const hrs = +document.getElementById('ph').value || 2;
      if (!ids.length || !exam) return toast('اختار مادة وتاريخ');
      db.plan = buildPlan(ids, exam, hrs); save(); mark(); route();
    }
    else if (a === 'startMemo') {
      const m = mat(id); const defs = NLP.shuffle(m.cards.filter(c => c.kind === 'def')).slice(0, 6);
      if (defs.length < 3) return toast('محتاج 3 تعريفات على الأقل');
      const short = s => s.length > 42 ? s.slice(0, 40) + '…' : s;
      memo = { id, tries: 0, sel: [], cards: NLP.shuffle(defs.flatMap((c, k) => [{ k, t: c.front }, { k, t: short(c.back) }])).map(x => ({ ...x, up: false, done: false })) };
      go('#/memo'); route();
    }
    else if (a === 'flipM') {
      const c = memo.cards[+el.dataset.i];
      if (c.up || c.done || memo.sel.length >= 2) return;
      c.up = true; memo.sel.push(+el.dataset.i);
      if (memo.sel.length === 2) {
        memo.tries++;
        const [x, y] = memo.sel.map(i => memo.cards[i]);
        if (x.k === y.k) { x.done = y.done = true; x.up = y.up = false; memo.sel = []; mark(); }
        else setTimeout(() => { x.up = y.up = false; memo.sel = []; route(); }, 900);
      }
      route();
    }
    else if (a === 'tStart') { tm = Date.now() + 25 * 60 * 1000; tick(); }
    else if (a === 'tStop') { tm = null; tick(); }
    else if (a === 'tick') { const d = db.plan.days[+el.dataset.d].tasks[+el.dataset.t]; d.done = el.checked; save(); mark(); route(); }
    else if (a === 'export') {
      const b = new Blob([JSON.stringify(db)], { type: 'application/json' });
      const u = document.createElement('a'); u.href = URL.createObjectURL(b); u.download = 'rafeeq-backup.json'; u.click();
    }
    else if (a === 'copyPay') { navigator.clipboard && navigator.clipboard.writeText(el.dataset.v).then(() => toast('اتنسخ')); }
    else if (a === 'import') document.getElementById('imp').click();
    else if (a === 'theme') {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      db.theme = next; save(); route();
    }
    else if (a === 'sortLib') { libSort = libSort === 'new' ? 'name' : 'new'; viewLib(libQuery, libSort); }
    else if (a === 'wipe') { if (confirm('هتمسح كل حاجة من على الجهاز. متأكد؟')) { db = { materials: [], plan: null, days: [], v: 2 }; save(); toast('اتمسح'); route(); } }
  });

  document.addEventListener('input', e => {
    if (e.target && e.target.id === 'libq') {
      libQuery = e.target.value;
      clearTimeout(libTimer);
      libTimer = setTimeout(() => { const v = libQuery; viewLib(v, libSort); const inp = document.getElementById('libq'); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }, 220);
    }
  });

  /* ---------- خريطة ذهنية ---------- */
  function mapData(m) {
    const secs = NLP.sections(m.text);
    const title = (secs.docTitle || m.title || 'المادة').slice(0, 40);
    const branches = secs.slice(0, 12).map(s => ({
      t: String(s.title).slice(0, 34),
      k: NLP.keywords(s.sentences.join(' '), 3).map(x => x.word).filter(Boolean)
    }));
    return { title, branches };
  }
  function mapSvg(d, plain) {
    const rowH = 58, gapY = 12;
    const rows = d.branches.map((b, i) => ({ b, y: 14 + i * (rowH + gapY) }));
    const H = Math.max(120, 14 + rows.length * (rowH + gapY)), rootY = H / 2;
    const C = plain ? { root: '#6d28d9', br: '#8b5cf6', ktxt: '#ede9fe', txt: '#ffffff', ln: '#a78bfa', bg: '#ffffff' }
      : { root: 'var(--p2)', br: 'var(--p3)', ktxt: '#ede9fe', txt: '#ffffff', ln: 'var(--p4)', bg: 'none' };
    const bx = 8, bw = 230, rx = bx + bw + 70, rw = 120, VW = rx + rw / 2 + 8;
    const cut = (t, n) => t.length > n ? t.slice(0, n - 1) + '…' : t;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${H}" width="100%" direction="${L.dir()}" font-family="system-ui,Tahoma,sans-serif" role="img" aria-label="خريطة ذهنية: ${esc(d.title)}">`;
    if (plain) s += `<rect width="100%" height="100%" fill="${C.bg}"/>`;
    s += `<rect x="${rx - rw / 2}" y="${rootY - 28}" width="${rw}" height="56" rx="14" fill="${C.root}"/><text x="${rx}" y="${rootY + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${C.txt}">${esc(cut(d.title, 14))}</text>`;
    rows.forEach(r => {
      const cy = r.y + rowH / 2;
      s += `<path d="M${rx - rw / 2} ${rootY} C ${rx - rw / 2 - 30} ${rootY}, ${bx + bw + 40} ${cy}, ${bx + bw} ${cy}" stroke="${C.ln}" stroke-width="2" fill="none"/>`;
      s += `<rect x="${bx}" y="${r.y}" width="${bw}" height="${rowH}" rx="12" fill="${C.br}"/><text x="${bx + bw / 2}" y="${r.y + 23}" text-anchor="middle" font-size="14" font-weight="700" fill="${C.txt}">${esc(cut(r.b.t, 24))}</text>`;
      if (r.b.k.length) s += `<text x="${bx + bw / 2}" y="${r.y + 44}" text-anchor="middle" font-size="12" fill="${C.ktxt}">${esc(cut(r.b.k.join(' · '), 32))}</text>`;
    });
    return s + '</svg>';
  }
  function mapPage(m, id) {
    const d = mapData(m);
    const body = d.branches.length < 2
      ? `<div class="card"><h3>خريطة ذهنية</h3><p class="muted">المادة مفيهاش عناوين كفاية تتقسم لفروع. اكتب عناوين أقسام في سطور لوحدها وجرّب تاني.</p></div>`
      : `<div class="card"><div class="cardhead"><h3>خريطة ذهنية</h3></div>
          <p class="muted small">الفروع هي عناوين المادة، والكلمات تحتها أكتر الكلمات تكراراً في كل قسم. بتتعمل على جهازك من النص نفسه.</p>
          <div class="mapbox" style="overflow-x:auto;margin:10px 0">${mapSvg(d, false)}</div>
          <div class="actions"><button class="btn alt sm" data-a="dlMap" data-v="svg">${ic('download', 16)} نزّل SVG</button><button class="btn alt sm" data-a="dlMap" data-v="png">${ic('download', 16)} نزّل صورة PNG</button><button class="btn alt sm" data-a="print">${ic('print', 16)} اطبع</button></div></div>`;
    page(hero(m.title, 'خريطة ذهنية', true), tabsHtml(id, 'map') + body, 'lib');
  }
  function dlBlob(b, name) { const u = document.createElement('a'); u.href = URL.createObjectURL(b); u.download = name; u.click(); setTimeout(() => URL.revokeObjectURL(u.href), 4000); }
  function dlMap(m, kind) {
    const svg = mapSvg(mapData(m), true), name = (m.title || 'خريطة').replace(/[\\/:*?"<>|]/g, '-') + ' - خريطة ذهنية';
    if (kind === 'svg') return dlBlob(new Blob([svg], { type: 'image/svg+xml' }), name + '.svg');
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/), w = +vb[1] * 2, h = +vb[2] * 2;
    const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); c.toBlob(b => b ? dlBlob(b, name + '.png') : toast('تعذر تجهيز الصورة'), 'image/png'); };
    img.onerror = () => toast('تعذر تجهيز الصورة، نزّل SVG');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('width="100%"', `width="${w}" height="${h}"`));
  }

  /* ---------- مسجّل المحاضرات ---------- */
  const REC = { mr: null, stream: null, chunks: [], blob: null, buf: null, url: '', t0: 0, tm: 0, busy: '', out: null };
  const recMime = () => ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4', 'audio/webm'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
  const fmtSize = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(n / 1024)) + ' ك.ب';
  const fmtT = s => ar(Math.floor(s / 60)) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function encodeWav(buf) {
    const ch = buf.numberOfChannels, n = buf.length, rate = buf.sampleRate, out = new DataView(new ArrayBuffer(44 + n * ch * 2));
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); out.setUint32(4, 36 + n * ch * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, n * ch * 2, true);
    const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, data[c][i])); out.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true); o += 2; }
    return new Blob([out], { type: 'audio/wav' });
  }
  async function resample(buf, rate) {
    const len = Math.max(1, Math.ceil(buf.duration * rate)), oc = new OfflineAudioContext(1, len, rate), s = oc.createBufferSource();
    s.buffer = buf; s.connect(oc.destination); s.start(); return oc.startRendering();
  }
  async function decodeBlob(b) {
    const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
    try { return await ctx.decodeAudioData(await b.arrayBuffer()); } finally { ctx.close && ctx.close(); }
  }
  function recUI() {
    const el = document.getElementById('recbox'); if (!el) return;
    const recording = REC.mr && REC.mr.state === 'recording';
    let h = '';
    if (recording) h += `<div class="center"><div class="big" style="color:#dc2626">${ic('fire', 40)}</div><b id="rect">${fmtT((Date.now() - REC.t0) / 1000)}</b><p class="muted small">بيسجّل دلوقتي</p><button class="btn block" data-a="recStop">وقّف التسجيل</button></div>`;
    else {
      h += `<div class="actions"><button class="btn" data-a="recStart" ${!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) ? 'disabled' : ''}>ابدأ تسجيل بالميكروفون</button><label class="btn alt" style="cursor:pointer">أو اختار ملف صوت<input type="file" id="recfile" accept="audio/*" hidden></label></div>`;
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) h += `<p class="muted small">متصفحك مش بيدعم التسجيل. تقدر تختار ملف صوت وتحوّله.</p>`;
    }
    if (REC.busy) h += `<p class="muted" role="status">${esc(REC.busy)}</p>`;
    if (REC.blob && !recording) {
      h += `<div class="card" style="margin-top:12px"><h3>التسجيل جاهز</h3><audio controls src="${REC.url}" style="width:100%"></audio>
        <p class="muted small">الحجم: ${fmtSize(REC.blob.size)}${REC.buf ? ' · المدة: <bdi>' + fmtT(REC.buf.duration) + '</bdi>' : ''}</p>
        <div class="actions"><button class="btn alt sm" data-a="recDl" data-v="orig">${ic('download', 16)} نزّل زي ما هو</button>
        <button class="btn alt sm" data-a="recDl" data-v="wav" ${REC.buf ? '' : 'disabled'}>${ic('download', 16)} حوّل لـ WAV</button>
        <button class="btn alt sm" data-a="recDl" data-v="wav16" ${REC.buf ? '' : 'disabled'}>${ic('download', 16)} WAV صغير (مونو 16 ك.هرتز)</button>
        <button class="btn alt sm" data-a="recDl" data-v="c24" ${REC.buf && recMime() ? '' : 'disabled'}>${ic('download', 16)} ضغط (24 كيلوبت)</button>
        <button class="btn alt sm" data-a="recDl" data-v="c12" ${REC.buf && recMime() ? '' : 'disabled'}>${ic('download', 16)} ضغط أعلى (12 كيلوبت)</button>
        <button class="btn alt sm" data-a="recClear">${ic('trash', 16)} امسح</button></div>
        <p class="muted small">الضغط بيسجّل الصوت تاني بجودة أقل، فبياخد نفس مدة التسجيل. الحجم النهائي بيظهر قبل التنزيل. صيغة الضغط بتتحدد حسب متصفحك (${esc((recMime().split(';')[0] || '').replace('audio/', '') || 'غير متاح')}). مفيش MP3 هنا.</p>
        ${REC.out ? `<div class="card" style="margin-top:10px"><b>الناتج: ${esc(REC.out.name)}</b> · ${fmtSize(REC.out.blob.size)}<div class="actions" style="margin-top:8px"><button class="btn sm" data-a="recSaveOut">نزّل الناتج</button></div></div>` : ''}</div>`;
    }
    el.innerHTML = h;
    const f = document.getElementById('recfile'); if (f) f.onchange = () => f.files[0] && recSet(f.files[0]);
  }
  async function recSet(b) {
    if (REC.url) URL.revokeObjectURL(REC.url);
    REC.blob = b; REC.url = URL.createObjectURL(b); REC.buf = null; REC.out = null; REC.busy = 'بنجهّز الصوت...'; recUI();
    try { REC.buf = await decodeBlob(b); REC.busy = ''; } catch (e) { REC.busy = 'المتصفح مقدرش يقرا الملف ده، هتقدر تنزله زي ما هو بس.'; }
    recUI();
  }
  async function recStart() {
    try {
      REC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (e) { toast('محتاج تسمح بالميكروفون'); return; }
    const mt = recMime(); REC.chunks = [];
    REC.mr = mt ? new MediaRecorder(REC.stream, { mimeType: mt }) : new MediaRecorder(REC.stream);
    REC.mr.ondataavailable = ev => ev.data && ev.data.size && REC.chunks.push(ev.data);
    REC.mr.onstop = () => { REC.stream.getTracks().forEach(t => t.stop()); clearInterval(REC.tm); recSet(new Blob(REC.chunks, { type: REC.mr.mimeType || mt || 'audio/webm' })); };
    REC.mr.start(1000); REC.t0 = Date.now(); REC.busy = '';
    REC.tm = setInterval(() => { const e = document.getElementById('rect'); if (e) e.textContent = fmtT((Date.now() - REC.t0) / 1000); else clearInterval(REC.tm); }, 500);
    recUI();
  }
  function ext(mime) { return /ogg/.test(mime) ? 'ogg' : /mp4/.test(mime) ? 'm4a' : 'webm'; }
  async function recCompress(bps) {
    const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC(), src = ctx.createBufferSource(), dest = ctx.createMediaStreamDestination(), mt = recMime();
    src.buffer = REC.buf; src.connect(dest);
    const mr = new MediaRecorder(dest.stream, { mimeType: mt, audioBitsPerSecond: bps }), chunks = [];
    mr.ondataavailable = ev => ev.data && ev.data.size && chunks.push(ev.data);
    const done = new Promise(r => { mr.onstop = r; });
    mr.start(); src.start(); src.onended = () => setTimeout(() => mr.state !== 'inactive' && mr.stop(), 300);
    await done; ctx.close && ctx.close();
    return new Blob(chunks, { type: mt });
  }
  async function recDl(kind) {
    if (!REC.blob) return;
    if (kind === 'orig') return dlBlob(REC.blob, 'تسجيل.' + ext(REC.blob.type));
    if (!REC.buf) return toast('الملف ده مينفعش يتحوّل');
    try {
      if (kind === 'wav') { REC.out = { blob: encodeWav(REC.buf), name: 'تسجيل.wav' }; }
      else if (kind === 'wav16') { REC.busy = 'بنحوّل...'; recUI(); REC.out = { blob: encodeWav(await resample(REC.buf, 16000)), name: 'تسجيل-صغير.wav' }; }
      else { REC.busy = 'بنضغط، هياخد ' + fmtT(REC.buf.duration) + '...'; recUI(); const b = await recCompress(kind === 'c12' ? 12000 : 24000); REC.out = { blob: b, name: 'تسجيل-مضغوط.' + ext(b.type) }; }
    } catch (e) { REC.busy = 'حصلت مشكلة في التحويل. جرّب «نزّل زي ما هو».'; recUI(); return; }
    REC.busy = ''; recUI();
  }
  function viewRec() {
    page(hero('مسجّل المحاضرات', 'سجّل أو اختار ملف صوت وحمّله بصيغة تانية', true),
      `<div class="card"><p class="muted small">التسجيل والتحويل والضغط كلهم بيحصلوا على جهازك، والصوت مبيتبعتش لأي مكان. مفيش تفريغ للنص من الصوت هنا.</p><div id="recbox"></div></div>`, '');
    recUI();
  }

  /* ---------- الراوتر ---------- */
  function route() {
    const p = location.hash.replace(/^#\/?/, '').split('/');
    switch (p[0]) {
      case '': return viewHome();
      case 'lib': return viewLib(libQuery, libSort);
      case 'add': return viewAdd();
      case 'm': return viewMat(p[1], p[2]);
      case 'tool': return viewTool(p[1]);
      case 'study': return viewStudy(p[1]);
      case 'review': return viewReview();
      case 'calc': return viewCalc();
      case 'plan': return viewPlan();
      case 'games': return viewGames();
      case 'rec': return viewRec();
      case 'memo': return viewMemo();
      case 'reviews': return viewReviews();
      case 'admin': return viewAdmin();
      case 'me': return viewMe();
      case 'support': return viewSupport();
      default: return viewHome();
    }
  }

  // الشكل: نهاري/ليلي محفوظ
  try {
    const t = db.theme;
    if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.setAttribute('data-theme', 'dark');
  } catch (e) {}

  /* ---------- اسأل المادة: جواب وشرح من نص المادة ---------- */
  const ASK_API = 'https://rafeeq-ask.khedma-app.workers.dev/';
  const ASK_LIMIT = 40;                 // أقصى أسئلة في اليوم من الجهاز
  const ASK_DKEY = 'rafeeq.askday';
  const ASK_MKEY = 'rafeeq.askmem';
  let askState = null;                  // {id, q, a, err, busy, src, prev, prevQ}

  const ASK_STOP = new Set(['من','في','على','عن','الى','إلى','هو','هي','ما','اي','أي','كيف','ليه','لماذا','امتى','متى','ايه','إيه','و','او','أو','ان','أن','كان','كانت','ده','دي','اللي','التي','الذي','هل','the','of','and','is','are','what','how','why','when','with']);
  function normAr(v) {
    return String(v || '').toLowerCase()
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  function sectionIndex(text, sents) {
    const lines = String(text).split(/\n+/).map(l => l.trim()).filter(Boolean);
    const HEAD = /^(?:الفصل|الباب|الوحدة|الدرس|المقدمة|مقدمة|الخاتمة|الخلاصة|الملخص|ملخص|المراجع|المصادر|Chapter|Section|Unit|Lesson|[0-9\u0660-\u0669]{1,2}[.)\-])/i;
    const heads = []; let pos = 0;
    for (const l of lines) {
      const w = l.split(/\s+/).length;
      if (HEAD.test(l) || (w <= 8 && l.length <= 60 && !/[.!?]$/.test(l))) heads.push({ pos, title: l.slice(0, 60) });
      pos += l.length + 1;
    }
    return sents.map(sn => { const at = text.indexOf(sn); let cur = ''; for (const h of heads) { if (h.pos <= at) cur = h.title; else break; } return cur; });
  }

  /* فهرس المادة مرة واحدة، وبيتبني تاني لو النص اتغير */
  function askIndex(m) {
    const key = m.id + ':' + m.text.length;
    if (askIndex.c && askIndex.c.key === key) return askIndex.c.v;
    const sents = NLP.splitSentences(m.text).map(x => x.trim()).filter(x => x.length > 15);
    const secs = sectionIndex(m.text, sents);
    const df = new Map();
    const docs = sents.map(x => {
      const ws = normAr(x).split(' ').filter(w => w.length > 1 && !ASK_STOP.has(w));
      const tf = new Map(); ws.forEach(w => tf.set(w, (tf.get(w) || 0) + 1));
      [...new Set(ws)].forEach(w => df.set(w, (df.get(w) || 0) + 1));
      return { x, tf, len: ws.length, n: normAr(x) };
    });
    const avg = docs.reduce((a, d) => a + d.len, 0) / (docs.length || 1) || 1;
    const v = { sents, secs, docs, df, avg, N: docs.length };
    askIndex.c = { key, v };
    return v;
  }

  /* اختيار أقرب جمل لسؤال الطالب (BM25) */
  function askHits(idx, q, top) {
    const terms = normAr(q).split(' ').filter(w => w.length > 1 && !ASK_STOP.has(w));
    if (!terms.length || !idx.N) return [];
    const k1 = 1.4, b = 0.75;
    return idx.docs.map((d, i) => {
      let score = 0;
      for (const t of terms) {
        const f = d.tf.get(t) || 0;
        if (!f) continue;
        const dfv = idx.df.get(t) || 0;
        const idf = Math.log(1 + (idx.N - dfv + 0.5) / (dfv + 0.5));
        score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / idx.avg));
      }
      if (!score) for (const t of terms) if (t.length > 3 && d.n.includes(t)) score += 0.35;
      return { i, score };
    }).filter(r => r.score > 0).sort((a, b2) => b2.score - a.score).slice(0, top || 6);
  }

  /* رقم الصفحة التقريبي في الـPDF (لو الملف اتقرا من PDF) */
  function askPageOf(m, s) {
    const pa = m.meta && m.meta.pageAt;
    if (!pa || !pa.length) return 0;
    const at = m.text.indexOf(s);
    if (at < 0) return 0;
    let page = 0;
    for (let i = 0; i < pa.length; i++) { if (pa[i][1] <= at) page = pa[i][0]; else break; }
    return page;
  }

  /* المقتطفات اللي بتتبعت + المصادر اللي بتتعرض */
  function askContext(m, q) {
    const idx = askIndex(m);
    const hits = askHits(idx, q, 8);
    if (!hits.length) return { passages: [], src: [] };
    const srcTop = hits.slice(0, 3).map(h => ({ s: idx.sents[h.i], sec: idx.secs[h.i] || '', page: askPageOf(m, idx.sents[h.i]) }));
    // مادة قصيرة: نبعتها كلها عشان الجواب يبقى كامل مش مقتطفات
    if (m.text.length <= 12000) return { passages: [m.text], src: srcTop };
    const take = new Set();
    hits.forEach(h => { for (let k = h.i - 1; k <= h.i + 1; k++) if (k >= 0 && k < idx.sents.length) take.add(k); });
    const order = [...take].sort((a, b) => a - b);
    const runs = []; let cur = [];
    order.forEach(k => {
      if (cur.length && k === cur[cur.length - 1] + 1) cur.push(k);
      else { if (cur.length) runs.push(cur); cur = [k]; }
    });
    if (cur.length) runs.push(cur);
    const passages = [];
    let total = 0;
    for (const run of runs) {
      let txt = run.map(k => idx.sents[k]).join(' ');
      const sec = idx.secs[run[0]] || '';
      if (sec) txt = '«' + sec + '»: ' + txt;
      if (total + txt.length > 7000) break;
      total += txt.length;
      passages.push(txt);
      if (passages.length >= 6) break;
    }
    return { passages, src: srcTop };
  }

  /* عدّاد أسئلة اليوم على الجهاز */
  function askDay() {
    const today = new Date().toISOString().slice(0, 10);
    let d = null;
    try { d = JSON.parse(localStorage.getItem(ASK_DKEY) || 'null'); } catch (e) {}
    if (!d || d.d !== today || typeof d.n !== 'number') { d = { d: today, n: 0 }; try { localStorage.setItem(ASK_DKEY, JSON.stringify(d)); } catch (e) {} }
    return d;
  }
  const askLeft = () => Math.max(0, ASK_LIMIT - askDay().n);
  function askUse() { const d = askDay(); d.n++; try { localStorage.setItem(ASK_DKEY, JSON.stringify(d)); } catch (e) {} }

  /* أجوبة اتسألت قبل كده على نفس الجهاز */
  function askMem() { try { return JSON.parse(localStorage.getItem(ASK_MKEY) || '{}'); } catch (e) { return {}; } }
  function askMemGet(k) { const o = askMem(); return typeof o[k] === 'string' ? o[k] : ''; }
  function askMemSet(k, v) {
    const o = askMem(); const ks = Object.keys(o);
    if (ks.length > 80) delete o[ks[0]];
    o[k] = v;
    try { localStorage.setItem(ASK_MKEY, JSON.stringify(o)); } catch (e) {}
  }
  const askKey = (m, q, prev) => m.id + '|' + (prev ? '1|' : '0|') + normAr(q).slice(0, 140);

  /* أمثلة أسئلة من المادة نفسها */
  function askExamples(m) {
    const out = [];
    if (L.lang === 'ar') {
      out.push('لخّصلي أهم حاجة في المادة');
      const k = (NLP.keywords(m.text, 6) || []).map(x => x.word).filter(w => w && w.length > 3 && !ASK_STOP.has(w));
      if (k[0]) out.push('إيه المقصود بـ«' + k[0] + '»؟');
      if (k[1] && k[2]) out.push('إيه الفرق بين «' + k[1] + '» و«' + k[2] + '»؟');
      out.push('إيه أهم نقطة لازم أحفظها؟');
    } else {
      out.push('Summarise the most important idea here');
      const k = (NLP.keywords(m.text, 6) || []).map(x => x.word).filter(w => w && w.length > 3);
      if (k[0]) out.push('What does "' + k[0] + '" mean here?');
      out.push('What is the key point I should remember?');
    }
    return out.slice(0, 3);
  }

  /* تنسيق الجواب: نقط وتخين بس، وكله متأمّن */
  function askInline(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function askFmt(t) {
    const lines = String(t || '').replace(/\r/g, '').split('\n');
    let html = '', kind = '', step = 0;
    const close = () => { if (kind) { html += kind === 'ol' ? '</ol>' : '</ul>'; kind = ''; } };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { continue; }
      const num = line.match(/^(\d{1,2})[.)\-]\s+(.*)$/);
      const bul = line.match(/^[-*•–]\s+(.*)$/);
      if (num) {
        close();
        step++;
        html += '<div class="askstep"><span class="askn">' + step + '.</span><div>' + askInline(num[2]) + '</div></div>';
      } else if (bul) {
        if (kind !== 'ul') { close(); html += '<ul class="askul">'; kind = 'ul'; }
        html += '<li>' + askInline(bul[1]) + '</li>';
      } else {
        close();
        html += '<p>' + askInline(line.replace(/^#+\s*/, '')) + '</p>';
      }
    }
    close();
    return html;
  }

  /* صوت عربي من الجهاز نفسه (مجاني، جوه المتصفح) */
  function askVoices() { try { return speechSynthesis.getVoices() || []; } catch (e) { return []; } }
  function askArVoice() {
    const vs = askVoices();
    return vs.find(v => /^ar/i.test(v.lang)) || vs.find(v => /arabic|العربية/i.test(v.name)) || null;
  }
  /* أصوات عربية على الجهاز، والراجل منها بالأول */
  const ASK_MALE = /(maged|naayf|hamed|tarek|tarik|kareem|karim|majed|abdullah|omar|ali|male|رجل|مذكر)/i;
  function askArVoices() {
    return askVoices().filter(v => /^ar/i.test(v.lang) || /arabic|العربية/i.test(v.name));
  }
  function askMaleVoice() { return askArVoices().find(v => ASK_MALE.test(v.name)) || null; }
  function askVoicePref() { try { return localStorage.getItem('rafeeq.voice') || ''; } catch (e) { return ''; } }
  /* اختيار واحد للصوت في كل حتة: المحفوظ ← الراجل ← أي صوت عربي (مع علم إنه مش راجل) */
  function askPickVoice() {
    const pref = askVoicePref();
    if (pref) { const c = askArVoices().find(v => v.name === pref); if (c) return { v: c, kind: 'pref' }; }
    const male = askMaleVoice();
    if (male) return { v: male, kind: 'male' };
    const any = askArVoice();
    return any ? { v: any, kind: 'any' } : { v: null, kind: 'none' };
  }
  /* آيفون ساعات بيأخر ظهور صوت Majed — محاولة واحدة كفاية بعد voiceschanged */
  /* استنى voiceschanged دايمًا (حتى لو فيه أصوات تانية ظاهرة)، لأن Majed على آيفون بيوصل متأخر */
  function askWaitVoices(ms) {
    return new Promise(res => {
      let done = false;
      const fin = () => { if (done) return; done = true; res(); };
      try { speechSynthesis.addEventListener('voiceschanged', fin, { once: true }); } catch (e) {}
      setTimeout(fin, ms || 1200);
    });
  }
  async function askPickVoiceWithRetry() {
    const p1 = askPickVoice();
    if (p1.kind === 'male' || p1.kind === 'pref') return p1;
    await askWaitVoices(1200);
    const p2 = askPickVoice();
    if (p2.kind === 'male' || p2.kind === 'pref') return p2;
    return p2.v ? p2 : p1;
  }
  const ASK_NO_MALE = ['مفيش صوت عربي راجل على الجهاز ده، فبنقرا بأقرب صوت عربي متاح. تقدر تختار صوت تاني من «حسابي» ← صوت الشرح، أو تضيف صوت راجل من إعدادات الجهاز.',
                       'No male Arabic voice on this device, so reading with the closest Arabic voice. Pick another in Profile → Explanation voice, or add a male voice in device settings.'];
  function askSpeed() { const v = parseFloat(localStorage.getItem('rafeeq.speed') || ''); return isFinite(v) && v >= 0.8 && v <= 1.6 ? v : 1.2; }
  function askSetSpeed(v) { try { localStorage.setItem('rafeeq.speed', String(v)); } catch (e) {} }
  function askSetVoice(v) { try { localStorage.setItem('rafeeq.voice', v); } catch (e) {} }
  /* قايمة الأصوات بتيجي من المتصفح بعد الرندر، فبنسألها تستنى شوية قبل ما نحكم إن مفيش صوت عربي */
  function askVoicesReady(ms) {
    return new Promise(res => {
      if (askVoices().length || !('speechSynthesis' in window)) return res();
      let done = false;
      const fin = () => { if (done) return; done = true; res(); };
      try { speechSynthesis.addEventListener('voiceschanged', fin, { once: true }); } catch (e) {}
      setTimeout(fin, ms || 1200);
    });
  }
  function askVoiceOptions() {
    return `<option value=""${!askVoicePref() ? ' selected' : ''}>تلقائي (أفضل صوت على الجهاز)</option>` +
      askArVoices().map(v => `<option value="${esc(v.name)}"${askVoicePref() === v.name ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})${ASK_MALE.test(v.name) ? ' — راجل' : ''}</option>`).join('');
  }
  function askVoiceHint() {
    if (askArVoices().length) return askMaleVoice() ? '' : 'مفيش صوت عربي راجل على الجهاز ده، فبنختار أول صوت عربي متاح. تقدر تختار صوت تاني من القايمة فوق، أو تضيف صوت راجل من إعدادات الجهاز.';
    return 'مفيش صوت عربي على الجهاز ده. تقدر تضيفه من إعدادات الجهاز: ويندوز: Settings ← Time & language ← Language & region ← أضف العربية ← Speech. أندرويد: Settings ← System ← Languages ← Text-to-speech ← ثبّت صوت عربي. آيفون: Settings ← Accessibility ← Spoken Content ← Voices ← Arabic.';
  }
  /* كلام منطوق للمعادلات: أرقام بالحروف ورموز بالكلام */
  const AR_ONES = ['صفر','واحد','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'];
  const AR_TEENS = ['عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
  const AR_TENS = ['','عشرة','عشرين','ثلاثين','أربعين','خمسين','ستين','سبعين','ثمانين','تسعين'];
  const AR_HUND = ['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة'];
  function arHundreds(n) {
    const out = [];
    const h = Math.floor(n / 100), r = n % 100;
    if (h) out.push(AR_HUND[h]);
    if (r) {
      if (r < 10) out.push(AR_ONES[r]);
      else if (r < 20) out.push(AR_TEENS[r - 10]);
      else { const t = Math.floor(r / 10), o = r % 10; out.push(AR_TENS[t]); if (o) out.push(AR_ONES[o]); }
    }
    return out.join(' و');
  }
  function arNumWords(raw) {
    let s = String(raw).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬\s]/g, '');
    if (!s || !/^\d+(\.\d+)?$/.test(s)) return raw;
    const dot = s.indexOf('.');
    if (dot > -1) {
      return arNumWords(s.slice(0, dot)) + ' فاصلة ' + s.slice(dot + 1).split('').map(d => AR_ONES[+d]).join(' ');
    }
    let n = parseInt(s, 10);
    if (!isFinite(n)) return raw;
    if (n === 0) return 'صفر';
    if (n > 999999999) return raw;
    const parts = [];
    const mil = Math.floor(n / 1000000);
    const th = Math.floor((n % 1000000) / 1000);
    const rest = n % 1000;
    if (mil) parts.push(mil === 1 ? 'مليون' : mil === 2 ? 'مليونان' : mil <= 10 ? arHundreds(mil) + ' ملايين' : arHundreds(mil) + ' مليون');
    if (th) parts.push(th === 1 ? 'ألف' : th === 2 ? 'ألفان' : th <= 10 ? arHundreds(th) + ' آلاف' : arHundreds(th) + ' ألف');
    if (rest) parts.push(arHundreds(rest));
    return parts.join(' و');
  }
  function sayMath(t) {
    let s = String(t || '');
    s = s.replace(/(^|[\s(])ح\s*\/\s*/g, '$1حساب ');
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, (m, a) => ' ' + arNumWords(a) + ' في المية ');
    s = s.replace(/[()\[\]]/g, ' ');
    s = s.replace(/\s*[−–]\s*/g, ' ناقص ').replace(/\s+-\s+/g, ' ناقص ');
    s = s.replace(/\s+\/\s+/g, ' على ').replace(/(\d)\s*\/\s*(\d)/g, '$1 على $2').replace(/\s*÷\s*/g, ' على ');
    s = s.replace(/\s*=\s*/g, ' يساوي ');
    s = s.replace(/\s*[×*]\s*/g, ' في ');
    s = s.replace(/\s*\+\s*/g, ' زائد ');
    s = s.replace(/(^|[\s،.:؛(])(\d+(?:[.,]\d+)?)/g, (m, pre, num) => pre + arNumWords(num));
    return s.replace(/\s+/g, ' ').trim();
  }
  /* نص الصوت: سطر الإجابة + الخطوات + الفكرة بس، من غير ترقيم ولا رموز ولا مصادر */
  function askSpeechText(a) {
    const lines = String(a || '').replace(/\r/g, '').split('\n').map(l => l.trim()).filter(Boolean)
      .filter(l => !/^(الكلام ده فين|المصادر|من المادة|صفحة\s)/.test(l));
    const out = [];
    for (let l of lines) {
      l = l.replace(/^#+\s*/, '').replace(/^(\d{1,2})[.)\-]\s*/, '').replace(/^[-*•–]\s*/, '');
      l = l.replace(/\*\*|__|`/g, '').replace(/[«»]/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '');
      l = l.replace(/\s+/g, ' ').trim();
      if (!l) continue;
      if (!/[.!؟?]$/.test(l)) l += '.';
      out.push(l);
    }
    return sayMath(out.join(' ')).replace(/\s+/g, ' ').trim();
  }
  let askAudio = null;
  function askStopAudio() {
    try { if (askAudio) { askAudio.pause(); askAudio.currentTime = 0; } } catch (e) {}
    askAudio = null;
    if (askState && askState.playing) { askState.playing = false; route(); }
  }
  async function askSay(txt) {
    if (askAudio) { askStopAudio(); toast(L.pick('اتوقف', 'Stopped')); return; }
    try { if (window.speechSynthesis && speechSynthesis.speaking) { speechSynthesis.cancel(); toast(L.pick('اتوقف', 'Stopped')); return; } } catch (e) {}
    const clean = askSpeechText(txt).slice(0, 1200);
    if (!clean) return toast(L.pick('مفيش كلام يتقرا', 'Nothing to read'));
    let pref = askVoicePref();
    if (pref === 'server') { askSetVoice(''); pref = ''; }
    const picked = await askPickVoiceWithRetry();
    const device = picked.v;
    if (device) { askSayDevice(clean, device, picked.kind === 'any' ? L.pick(ASK_NO_MALE[0], ASK_NO_MALE[1]) : ''); return; }
    /* مفيش صوت عربي على الجهاز: بنعرض زرار موافقة قبل ما أي نص يتبعت للسيرفر */
    if (askState) { askState.sayErr = 'device'; askState.sayText = clean; route(); }
    toast(L.pick('مفيش صوت عربي على الجهاز ده — من «حسابي» تقدر تعرف إزاي تضيف صوت عربي', 'No Arabic voice on this device - see Profile for how to add one'));
  }
  function askSayDevice(clean, forced, note) {
    if (!('speechSynthesis' in window)) { toast(L.pick('الصوت مش شغال على الجهاز ده — الجواب مكتوب قدامك', 'No audio on this device — the answer is written above')); return; }
    const go = (v) => {
      try {
        const u = new SpeechSynthesisUtterance(clean.slice(0, 4000));
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = L.lang === 'en' ? 'en-US' : 'ar-EG'; }
        u.rate = askSpeed();
        speechSynthesis.speak(u);
      } catch (e) { toast(L.pick('مش قادرين نشغل الصوت', 'Could not start the voice')); return; }
      if (v) toast(note || L.pick('بيقرا الجواب… اضغط تاني عشان توقف', 'Reading… tap again to stop'));
      else {
        if (askState) askState.noVoice = true;
        toast(L.pick('صوت عربي مش متاح على الجهاز — بنقرا بصوت الجهاز', 'No Arabic voice on this device — reading with the default voice'));
        route();
      }
    };
    let v = forced || askArVoice();
    if (!v && !askVoices().length && 'onvoiceschanged' in speechSynthesis) {
      let done = false;
      const fin = () => { if (done) return; done = true; go(askArVoice()); };
      speechSynthesis.addEventListener('voiceschanged', fin, { once: true });
      setTimeout(fin, 600);
    } else go(v);
  }

  const ASK_NUM = /(احسب|احسبلي|المطلوب|قيد|رصيد|نسبة|قسط|فايدة|فائدة|ضريبة|معدل|كم|قد إيه|كام)/;
  function askIsNumeric(q) { return /[0-9\u0660-\u0669]/.test(String(q)) || ASK_NUM.test(String(q)); }

  async function askRun(m, q, prev, prevQ) {
    q = String(q || '').trim();
    if (q.length < 2) return;
    const display = String(prevQ || q).trim();
    const ctx = askContext(m, prevQ || q);
    askState = { id: m.id, q: display, lastQ: q, prev: prev || '', prevQ: prevQ || '', a: '', err: '', busy: true, src: ctx.src, numeric: askIsNumeric(prevQ || q) };
    mark(); route();
    if (!ctx.passages.length) { askState.busy = false; askState.err = 'none'; return route(); }
    const ck = askKey(m, q, prev);
    const cached = askMemGet(ck);
    if (cached) { askState.busy = false; askState.a = cached; return route(); }
    if (askLeft() <= 0) { askState.busy = false; askState.err = 'cap'; return route(); }
    try {
      const r = await fetch(ASK_API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ q: q.slice(0, 400), l: L.lang === 'en' ? 'en' : 'ar', p: ctx.passages, prev: (prev || '').slice(0, 900), n: askIsNumeric(prevQ || q) ? 1 : 0 })
      });
      const d = await r.json().catch(() => null);
      if (d && d.a) { askState.a = d.a; askMemSet(ck, d.a); askUse(); }
      else if (r.status === 429 || (d && d.e === 'rate')) askState.err = 'rate';
      else if (d && d.e === 'limit') askState.err = 'cap';
      else askState.err = 'busy';
    } catch (e) { askState.err = 'net'; }
    askState.busy = false;
    route();
    const box = document.getElementById('askans');
    if (box) setTimeout(() => { try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 60);
  }

  function askPage(m, id) {
    const st = askState && askState.id === m.id ? askState : null;
    const q = st ? st.q : '';
    const T = (a, e) => L.pick(a, e);
    const ex = askExamples(m);
    const box = `<div class="card askbox">
      <h3>${T('اسأل المادة', 'Ask the material')}</h3>
      <p class="muted small">${T('اكتب سؤالك في أي حاجة في المادة، ورفيق يجاوبك ويشرحلك من نص المادة نفسه ويقولك الكلام ده فين.', 'Ask anything about the material. Rafeeq answers and explains from the text itself, and shows you where it is.')}</p>
      <div class="askrow">
        <input id="askq" type="search" class="askinput" value="${esc(q)}" placeholder="${T('مثال: إيه الفرق بين … و …؟', 'e.g. What is the difference between … and …?')}" aria-label="${T('سؤالك', 'Your question')}" enterkeyhint="search" autocomplete="off">
        <button class="btn askgo" data-a="askGo">${T('اسأل', 'Ask')}</button>
      </div>
      ${q ? '' : `<div class="chips askex">${ex.map(e => `<button class="chip" data-a="askPick" data-q="${esc(e)}">${esc(e)}</button>`).join('')}</div>`}
      <p class="asknote">${T('سؤالك والمقتطفات اللي من مادتك بيتبعتوا للسيرفر عشان يتجهّز الجواب، ومش بنحفظهم ولا بنسجّلهم.', 'Your question and the excerpts from your material are sent to the server to prepare the answer. They are not stored or logged.')}</p>
    </div>`;

    let answer = '';
    if (st && st.busy) {
      answer = `<div class="card askans" id="askans"><div class="askhead"><span class="askdot"></span>${T('بيدوّر في مادتك ويكتب الجواب…', 'Reading your material…')}</div>
        <div class="askskel"><i></i><i></i><i></i></div></div>`;
    } else if (st && st.a) {
      const src = st.src || [];
      answer = `<div class="card askans" id="askans">
        <div class="askhead"><span class="askdot"></span>${T('جواب من مادتك', 'Answer from your material')}</div>
        <div class="askbody" dir="auto">${askFmt(st.a)}</div>
        ${st.numeric ? `<p class="askwarn">${T('ده شرح للحل — راجع الأرقام مع مادتك.', 'This explains the solution - check the numbers against your material.')}</p>` : ''}
        ${src.length ? `<details class="asksrc"><summary>${T('الكلام ده فين في المادة', 'Where this is in the material')}</summary><ol>${src.map(s => `<li><span class="askloc">${s.sec ? esc(s.sec) : T('من المادة', 'From the material')}${s.page ? ' · ' + T('صفحة ', 'page ') + ar(s.page) : ''}</span><span class="askqt" dir="auto">${esc(s.s)}</span></li>`).join('')}</ol></details>` : ''}
        <div class="asklisten">
          <button class="btn alt asklistenbtn${st.playing ? ' on' : ''}" data-a="askSay">${ic('vol', 18)} ${st.playing ? T('وقف الشرح', 'Stop') : T('اسمع الشرح', 'Listen')}</button>
          ${st.playing ? `<span class="muted small">${T('بيشغّل الصوت…', 'Playing…')}</span>` : ''}
          ${st.sayErr === 'device' ? `<span class="muted small">${T('جهازك مفيهوش صوت عربي، فالجواب مكتوب فوق. من «حسابي» فيه خطوات إضافة صوت عربي في ويندوز وأندرويد وآيفون.', 'Your device has no Arabic voice, so the answer is written above. «حسابي» has the steps to add one on Windows, Android and iPhone.')}</span>` : ''}
          ${st.sayErr === 'audio' ? `<span class="muted small">${T('الصوت مش راضي يشتغل دلوقتي. الجواب مكتوب فوق.', 'Audio is not starting right now. The answer is written above.')}</span>` : ''}
        </div>
        <div class="chips askmore">
          <button class="chip" data-a="askFollow" data-k="simpler">${T('بسّط أكتر', 'Simpler')}</button>
          <button class="chip" data-a="askFollow" data-k="example">${T('مثال من المادة', 'Example from the text')}</button>
          <button class="chip" data-a="askFollow" data-k="why">${T('ليه؟', 'Why?')}</button>
        </div>
      </div>`;
    } else if (st && st.err === 'none') {
      answer = `<div class="card askans" id="askans"><div class="askhead"><span class="askdot warn"></span>${T('مفيش حاجة قريبة من كده في المادة', 'Nothing close to that in the material')}</div>
        <p class="muted">${T('جرّب كلمات من المادة نفسها، أو اسأل عن جزء موجود بالفعل.', 'Try words from the material itself, or ask about a part that is already there.')}</p></div>`;
    } else if (st && st.err) {
      const msg = st.err === 'cap'
        ? T('وصلت لحد الأسئلة النهاردة (40 سؤال من الجهاز ده، أو حد الموقع كله). بيتصفّر لوحده بعد نص الليل، وكل باقي رفيق شغال عادي.', 'You reached today\'s question limit. It resets after midnight, and the rest of Rafeeq keeps working.')
        : st.err === 'rate'
          ? T('استنى دقيقة وجرّب تاني — في حد للأسئلة في الدقيقة عشان الخدمة تفضل شغالة للكل.', 'Wait a minute and try again - there is a per-minute limit so the service stays up for everyone.')
          : T('السيرفر مشغول دلوقتي. جرّب تاني بعد لحظة.', 'The server is busy right now. Try again in a moment.');
      answer = `<div class="card askans" id="askans"><div class="askhead"><span class="askdot warn"></span>${T('مقدرناش نجهّز الجواب', 'Could not prepare the answer')}</div>
        <p class="muted">${esc(msg)}</p>
        ${st.err !== 'cap' ? `<button class="btn alt block" data-a="askRetry">${T('جرّب تاني', 'Try again')}</button>` : ''}
        ${(st.src || []).length ? `<div class="askfallback"><b>${T('أقرب حاجة في مادتك:', 'Closest part of your material:')}</b>${(st.src || []).slice(0, 2).map(s => `<div class="pt" dir="auto">${esc(s.s)}</div>`).join('')}</div>` : ''}</div>`;
    }

    page(hero(m.title, T('اسأل المادة', 'Ask the material'), true), tabsHtml(id, 'ask') + box + answer, 'lib');
    const input = document.getElementById('askq');
    if (input) input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); const b = document.querySelector('[data-a="askGo"]'); if (b) b.click(); }
    });
  }

  /* ---------- امتحان محاكاة ---------- */
  let exam = null, exTimer = null;
  function startExamClock() {
    if (exTimer) clearInterval(exTimer);
    exTimer = setInterval(() => {
      const el2 = document.getElementById('exclock');
      if (!exam) { clearInterval(exTimer); return; }
      const left = Math.max(0, exam.endAt - Date.now());
      const s2 = Math.ceil(left / 1000);
      if (el2) el2.textContent = `${ar(Math.floor(s2 / 60))}:${String(s2 % 60).padStart(2, '0')}`;
      if (left <= 0) { clearInterval(exTimer); exTimer = null; exam.timeUp = true; exam.i = exam.qs.length; exam.pick = null; route(); }
    }, 1000);
  }
  function examPage(m, id) {
    if (!exam || exam.id !== m.id) {
      return page(hero(m.title, 'امتحان محاكاة', true), tabsHtml(id, 'exam') + `<div class="card"><h3>امتحان محاكاة</h3><p class="muted small">اختار عدد الأسئلة والوقت، وهنعد لك النتيجة في الآخر.</p>
        <div class="row2"><label class="muted small">عدد الأسئلة<input id="exn" type="number" min="3" max="30" value="10" inputmode="numeric"></label><label class="muted small">الوقت بالدقايق<input id="exm" type="number" min="1" max="120" value="10" inputmode="numeric"></label></div>
        <button class="btn block" data-a="examStart" style="margin-top:12px">ابدأ الامتحان</button></div>`, 'lib');
    }
    if (exam.i >= exam.qs.length) {
      if (exTimer) { clearInterval(exTimer); exTimer = null; }
      const pct = Math.round(exam.ok / exam.qs.length * 100);
      return page(hero(m.title, 'نتيجة الامتحان', true), tabsHtml(id, 'exam') + `<div class="card center"><div class="score">${ar(exam.ok)}/${ar(exam.qs.length)}</div><p>${pct >= 80 ? 'ممتاز!' : pct >= 50 ? 'كويس، كمّل مراجعة.' : 'محتاج مراجعة تانية.'}</p><p class="muted small">النسبة: ${ar(pct)}%${exam.timeUp ? ' · خلص الوقت' : ''}</p><button class="btn block" data-a="examStart" style="margin-top:12px">امتحان جديد</button></div>
        ${exam.wrong.length ? `<div class="card"><h3>راجع غلطك <span class="count">${ar(exam.wrong.length)}</span></h3>${exam.wrong.map(w => `<div class="term" dir="auto"><b>${esc(w.q)}</b><span>الإجابة الصح: ${esc(w.a)}</span></div>`).join('')}</div>` : '<div class="card"><p class="muted">مفيش غلط. تمام.</p></div>'}`, 'lib');
    }
    const q = exam.qs[exam.i];
    const opts = q.type === 'mcq' ? q.options : [true, false];
    const body = `<div class="card"><div class="rowline"><span class="muted">سؤال ${ar(exam.i + 1)} من ${ar(exam.qs.length)}</span><b id="exclock">—</b></div><div class="prog"><i style="width:${exam.i / exam.qs.length * 100}%"></i></div>
      <b class="lbl">${q.type === 'tf' ? 'صح ولا غلط؟' : 'كمّل الجملة'}</b><p class="qtext" dir="auto">${esc(q.q)}</p>
      ${opts.map((o, k) => { let cls = ''; if (exam.pick !== null) { if (o === q.a) cls = 'ok'; else if (k === exam.pick) cls = 'bad'; } return `<button class="opt ${cls}" dir="auto" data-a="examPick" data-k="${k}" ${exam.pick !== null ? 'disabled' : ''}>${q.type === 'tf' ? (o ? 'صح' : 'غلط') : esc(o)}</button>`; }).join('')}
      ${exam.pick !== null ? `<div class="pt" dir="auto">${esc(q.why)}</div><button class="btn block" style="margin-top:10px" data-a="examNext">${exam.i + 1 >= exam.qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}</button>` : ''}</div>`;
    page(hero(m.title, 'امتحان محاكاة', true), tabsHtml(id, 'exam') + body, 'lib');
    if (!exTimer) startExamClock();
  }

  /* ---------- صوت ---------- */
  async function speak(text) {
    try {
      if (!('speechSynthesis' in window)) return toast('المتصفح ده مش بيدعم القراءة الصوتية');
      const t = String(text || '').trim();
      if (!t) return toast('مفيش كلام يتقرا');
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t.slice(0, 4000));
      const vs = speechSynthesis.getVoices() || [];
      const wantAr = L.isArabic(t);
      const wantZh = !wantAr && /[\u3400-\u4DBF\u4E00-\u9FFF]/.test(t);
      let v = null, note = '';
      if (wantAr) {
        const picked = await askPickVoiceWithRetry();
        v = picked.v;
        if (picked.kind === 'any') note = ASK_NO_MALE[0];
      } else if (wantZh) {
        v = vs.find(x => /^zh/i.test(x.lang)) || vs.find(x => /chinese|中文|普通話|普通话/i.test(x.name)) || null;
      } else {
        v = vs.find(x => /^en[-_]/i.test(x.lang)) || vs.find(x => /english/i.test(x.name)) || null;
      }
      if (v) u.voice = v;
      u.lang = v ? v.lang : (wantAr ? 'ar-EG' : wantZh ? 'zh-CN' : 'en-US');
      u.rate = askSpeed();
      speechSynthesis.speak(u);
      toast(note || 'بيقرا... اضغط تاني عشان توقف');
    } catch (e) { toast('مش قادرين نشغل الصوت'); }
  }

  /* ---------- تصدير Word ---------- */
  function exportWord(m) {
    const lines = summaryText(m).split('\n').map(l => `<p>${esc(l)}</p>`).join('');
    const dw = L.isArabic(m.text) ? 'rtl' : 'ltr';
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(m.title)}</title></head><body dir="${dw}" style="font-family:Arial,serif;direction:${dw}">${lines}</body></html>`;
    const b = new Blob(['\ufeff' + html], { type: 'application/msword' });
    const u = document.createElement('a'); u.href = URL.createObjectURL(b);
    u.download = (m.title || 'ملخص').replace(/[\\/:*?"<>|]/g, '-') + ' - ملخص.doc';
    u.click(); setTimeout(() => URL.revokeObjectURL(u.href), 4000); toast('اتنزّل');
  }

  window.RAF = { esc, ic, page, hero, toast, mark, go, route };
  window.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
