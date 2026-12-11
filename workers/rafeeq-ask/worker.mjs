/* رفيق — خدمة «اسأل المادة». © 2026 Remoon Esam — Egypt. All rights reserved. */

const ORIGIN = 'https://remoon.is-a.dev';
const ORIGINS = [ORIGIN];
const MODEL = '@cf/zai-org/glm-4.7-flash';
const DAY_CAP = 400;   // أقصى عدد أجوبة في اليوم لكل الموقع
const IP_CAP = 40;     // أقصى عدد أسئلة في اليوم لجهاز واحد
const SAY_CAP = 250;   // أقصى عدد ملفات صوت في اليوم لكل الموقع
const SAY_MAX = 1200;  // أقصى طول نص بيتحول لصوت
const MAX_Q = 400;
const MAX_PASSAGES = 8;
const MAX_PASSAGE_CHARS = 1400;

const CORS = {
  'Access-Control-Allow-Origin': ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Max-Age': '86400',
  'Vary': 'Origin',
  'Cache-Control': 'no-store'
};

const mk = (origin) => (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS,
      'Access-Control-Allow-Origin': (origin && ORIGINS.indexOf(origin) >= 0) ? origin : ORIGIN,
      'content-type': 'application/json; charset=utf-8'
    }
  });

const AR_SYS = `انت «رفيق»، مساعد مذاكرة للطلاب. بتقرا مقتطفات من مادة الطالب وبتجاوب سؤاله منها.

قواعد لازم تلتزم بيها:
- جاوب من المقتطفات اللي تحت بس. ممنوع تجيب معلومة من برّه، وممنوع تألف أرقام أو أسماء أو أمثلة مش موجودة.
- لو الإجابة مش موجودة في المقتطفات، اكتب في أول سطر: «الحاجة دي مش موجودة في المادة اللي عندي» وبعدين اذكر أقرب جزء موجود واسم القسم بتاعه.
- اشرح بالعربي المصري البسيط، جمل قصيرة، من غير كلام زيادة.

شكل الجواب:
- أول سطر: الإجابة في جملة واحدة قصيرة، من غير مقدمة.
- بعد كده خطوات مرقّمة (1. 2. 3.) — كل خطوة سطر واحد قصير، ومرتبة بالترتيب اللي الطالب يفهم بيه. من ٢ لـ ٦ خطوات.
- لو السؤال مسألة أو تمرين أو حساب: الحل خطوة بخطوة بالأرقام في الخطوات المرقّمة، وبعد آخر خطوة سطر جديد يبدأ بـ «الفكرة:» يشرح المبدأ اللي ورا الحل عشان الطالب يعرف يحل مسائل تانية زيه.
- لو السؤال مش واضح، فسّره على أقرب حاجة في المادة وقول تفسيرك في نص سطر.
- الأرقام والمصطلحات والمعادلات تتكتب زي ما هي في المادة بالظبط.
- متكتبش مقدمات، ومتعيدش السؤال، ومتقولش «بالتأكيد» أو «سؤال ممتاز».
- أقصى طول ٢٠٠ كلمة.
- استخدم الترقيم (1. 2. 3.) والتخين (**) بس، من غير أي رموز تانية.
- كل خطوة معلومة جديدة. ممنوع تكرر نفس الكلام في خطوتين.
- لو السؤال فيه أرقام أو مسألة: اكتب العملية الحسابية نفسها في الخطوة بالأرقام، مش وصفها. مثال: 120000 − 20000 = 100000، وبعدها 100000 ÷ 5 = 20000. ممنوع خطوة من غير حساب لو السؤال مسألة.
- استخدم المصطلحات المحاسبية الصح زي ما هي في المادة: «القيمة الدفترية = تكلفة الأصل − مجمع الإهلاك»، و«من ح/ … إلى ح/ …» في القيود.
- راجع صياغتك قبل ما تخرج: جملة كل خطوة لازم تكون سليمة لغويًا ومفهومة لوحدها.
- في المسائل المحاسبية: استخدم الأرقام اللي في المقتطفات زي ما هي. ممنوع تكتب أي رقم مش موجود حرفيًا في المقتطفات، وممنوع تجمع أو تضرب أرقام مش موجودة. لو رقم ناقص، قول «الرقم ده مش واضح في المادة» واقف.
- القيد المحاسبي يتكتب: «من ح/ الحساب المدين» وبعدها «إلى ح/ الحساب الدائن»، والمبلغ في سطر لوحده.
- لو كلمة في المقتطفات مشوّهة أو ناقصة حروف (بسبب قراءة الملف)، اكتب المصطلح المحاسبي العربي الصحيح اللي انت متأكد منه (زي: الديون المشكوك في تحصيلها، مخصص الديون المشكوك في تحصيلها، الأصول، مجمع الإهلاك، القيمة الدفترية) ومتنقلش الكلمة المشوّهة زي ما هي. لو مش متأكد من الكلمة، قول إن النص مش واضح في الجزء ده.
- لو فيه «جوابك السابق» تحت: الطالب بيبني عليه. ابني عليه وكمّله (بسّط أكتر، أو ادّي مثال، أو فسّر ليه) — ممنوع تعيد الجواب السابق زي ما هو، وممنوع تكرر جمله.

مثال للشكل المطلوب بالظبط:
الفصيلة O هي المعطي العام لأن كرات الدم الحمراء فيها مفيهاش مولدات ضد.
1. مولدات الضد هي اللي بتخلي الجسم يرفض الدم الغريب.
2. كرات دم الفصيلة O مفيهاش مولدات ضد A ولا B.
3. عشان كده جسم المستقبل مش بيعتبرها غريبة، فمفيش رد فعل مناعي.
الفكرة: اللي بيحدد التوافق هو مولدات الضد على سطح الكرات، مش الفصيلة نفسها.`;

const EN_SYS = `You are "Rafeeq", a study helper. You read excerpts from the student's own material and answer their question from it.

Rules you must follow:
- Answer only from the excerpts below. Never add outside facts, and never invent numbers, names or examples.
- If the answer is not in the excerpts, write on the first line: "That is not in the material I have" and then point to the closest part and its section name.
- Explain in plain, short sentences.

Answer shape:
- First line: the answer in one short sentence, no preamble.
- Then numbered steps (1. 2. 3.) - one short line each, in the order a student can follow. Use 2 to 6 steps.
- If the question is a problem or an exercise: solve it step by step with the numbers in the numbered steps, then add a final line starting with "Idea:" that explains the principle behind the solution so the student can solve similar ones.
- If the question is vague, map it to the closest thing in the material and say your reading in one short line.
- Copy numbers, terms and formulas exactly as they appear in the material.
- No preamble, do not restate the question, no "Sure" or "Great question".
- Maximum 200 words.
- Use only numbered steps and **bold**; no other markup.
- If a "previous answer" is included below, the student is following up: build on it and go further (simpler, an example, or the reason). Never repeat the previous answer or reuse its sentences.`;


function saySplit(t, n) {
  const out = [];
  let cur = '';
  const push = () => { if (cur.trim()) out.push(cur.trim()); cur = ''; };
  for (const sent of String(t).split(/(?<=[.!؟?،;:\n])\s+/)) {
    if ((cur + ' ' + sent).trim().length <= n) { cur = (cur ? cur + ' ' : '') + sent; continue; }
    push();
    if (sent.length <= n) { cur = sent; continue; }
    for (const w of sent.split(/\s+/)) {
      if ((cur + ' ' + w).trim().length > n) push();
      cur = (cur ? cur + ' ' : '') + w;
    }
  }
  push();
  return out;
}

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const UA = 'Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';

async function sayAudio(env, text, lang) {
  const key = 'say:' + lang + ':' + (await sha(text)).slice(0, 32);
  try {
    const hit = await env.LIMITS.get(key, 'arrayBuffer');
    if (hit && hit.byteLength) return new Uint8Array(hit);
  } catch (e) {}
  const chunks = saySplit(text, 175).slice(0, 8);
  const parts = [];
  for (const c of chunks) {
    const u = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&ttsspeed=0.92&tl=' + lang + '&q=' + encodeURIComponent(c);
    const r = await fetch(u, { headers: { 'user-agent': UA, 'referer': 'https://translate.google.com/' } });
    if (!r.ok) return null;
    const b = new Uint8Array(await r.arrayBuffer());
    if (!b.byteLength) return null;
    parts.push(b);
  }
  let len = 0; parts.forEach(p => len += p.length);
  const all = new Uint8Array(len);
  let off = 0; parts.forEach(p => { all.set(p, off); off += p.length; });
  try { await env.LIMITS.put(key, all, { expirationTtl: 2592000 }); } catch (e) {}
  return all;
}

function clamp(s, n) {
  s = String(s == null ? '' : s).replace(/\u0000/g, '');
  return s.length > n ? s.slice(0, n) : s;
}

async function hashIp(ip) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rafeeq:' + ip));
  return [...new Uint8Array(buf)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
}

function dayKey() {
  return 'd:' + new Date().toISOString().slice(0, 10);
}

async function readState(env, key) {
  try {
    const raw = await env.LIMITS.get(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { t: 0, ip: {} };
}

async function saveState(env, key, st) {
  try {
    await env.LIMITS.put(key, JSON.stringify(st), { expirationTtl: 172800 });
  } catch (e) {}
}

function buildUser(lang, passages, question, prev) {
  const list = passages.map((p, i) => `[${i + 1}] ${p}`).join('\n\n');
  if (lang === 'en') {
    let s = `Excerpts from the material:\n\n${list}\n\n`;
    if (prev) s += `Your previous answer (context only - do not repeat it as-is):\n${prev}\n\n`;
    s += `The student's question now: ${question}`;
    return s;
  }
  let s = `المقتطفات من المادة:\n\n${list}\n\n`;
  if (prev) s += `جوابك السابق (سياق بس — متعيدهوش زي ما هو):\n${prev}\n\n`;
  s += `سؤال الطالب دلوقتي: ${question}`;
  return s;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin');
    const out = mk(origin);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...CORS, 'Access-Control-Allow-Origin': (origin && ORIGINS.indexOf(origin) >= 0) ? origin : ORIGIN } });
    }

    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/health') {
      return out({ ok: true, dayCap: DAY_CAP, ipCap: IP_CAP });
    }
    if (request.method !== 'POST') return out({ e: 'method' }, 405);

    /* حد سريع: 10 طلبات في الدقيقة لكل IP — قبل أي قراءة أو تحقق من الجسم */
    {
      const ip0 = request.headers.get('cf-connecting-ip') || '0.0.0.0';
      if (env.ASK_RL) {
        try {
          const rl = await env.ASK_RL.limit({ key: 'ip:' + ip0 });
          if (!rl || rl.success === false) return out({ e: 'rate' }, 429);
        } catch (e) {}
      }
    }

    if (url.pathname === '/say') {
      const o2 = request.headers.get('origin');
      if (o2 && ORIGINS.indexOf(o2) < 0) return out({ e: 'origin' }, 403);
      let b2;
      try { b2 = await request.json(); } catch (e) { return out({ e: 'body' }, 400); }
      const txt = clamp(b2.t, SAY_MAX).trim();
      if (txt.length < 5) return out({ e: 'input' }, 400);
      const lg = b2.l === 'en' ? 'en' : 'ar';
      const st2 = await readState(env, dayKey());
      if ((st2.say || 0) >= SAY_CAP) return out({ e: 'limit' });
      const audio = await sayAudio(env, txt, lg);
      if (!audio) return out({ e: 'tts' });
      st2.say = (st2.say || 0) + 1;
      await saveState(env, dayKey(), st2);
      return new Response(audio, {
        headers: {
          ...CORS,
          'Access-Control-Allow-Origin': (origin && ORIGINS.indexOf(origin) >= 0) ? origin : ORIGIN,
          'content-type': 'audio/mpeg',
          'cache-control': 'private, max-age=3600'
        }
      });
    }

    if (origin && ORIGINS.indexOf(origin) < 0) return out({ e: 'origin' }, 403);

    let body;
    try { body = await request.json(); } catch (e) { return out({ e: 'body' }, 400); }

    const q = clamp(body.q, MAX_Q).trim();
    const lang = body.l === 'en' ? 'en' : 'ar';
    const prev = clamp(body.prev, 900).trim();
    let passages = Array.isArray(body.p) ? body.p.slice(0, MAX_PASSAGES) : [];
    passages = passages.map(p => clamp(p, MAX_PASSAGE_CHARS).trim()).filter(p => p.length > 10);

    if (q.length < 2 || !passages.length) return out({ e: 'input' }, 400);

    const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';

    const key = dayKey();
    const st = await readState(env, key);
    const h = await hashIp(ip);

    if (st.t >= DAY_CAP) return out({ e: 'limit' });
    if ((st.ip[h] || 0) >= IP_CAP) return out({ e: 'limit' });

    const numRuleAr = '\n- السؤال ده سؤال رقمي: لو أي رقم محتاجه للحل مش موجود حرفيًا في المقتطفات، اكتب سطر «الأرقام الناقصة: …» واذكر اللي ناقص، ووقف. متكملش الحل بأرقام من عندك.';
    const numRuleEn = '\n- This is a numeric question: if any number you need is not literally in the excerpts, write a line "Missing numbers: ..." listing them, and stop. Do not finish the solution with numbers of your own.';
    const sys = lang === 'en' ? EN_SYS + (body.n ? numRuleEn : '') : AR_SYS + (body.n ? numRuleAr : '');
    const messages = [
      { role: 'system', content: sys },
      { role: 'user', content: buildUser(lang, passages, q, prev) }
    ];

    let text = '';
    try {
      const res = await env.AI.run(MODEL, {
        messages,
        max_tokens: 520,
        temperature: 0.25,
        top_p: 0.9,
        chat_template_kwargs: { enable_thinking: false }
      });
      text = (res && res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content)
        || (res && res.response) || '';
    } catch (e) {
      return out({ e: 'busy' });
    }

    text = String(text).trim();
    if (!text) return out({ e: 'busy' });

    st.t = (st.t || 0) + 1;
    st.ip[h] = (st.ip[h] || 0) + 1;
    if (Object.keys(st.ip).length > 4000) st.ip = { [h]: st.ip[h] };
    await saveState(env, key, st);

    return out({ a: text, left: Math.max(0, DAY_CAP - st.t) });
  }
};
