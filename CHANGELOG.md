# سجل التغييرات — remoon.is-a.dev

كل تعديل بيتنشر على المواقع بيتسجل هنا: التاريخ، الصفحة، الغلطة، الإصلاح، والكوميت. 
الملف ده هو المصدر الوحيد للعدّ، فأي رقم بيتقال عن شغلنا لازم يطلع منه.

قاعدة: أي تعديل يتنشر لازم يتضاف هنا في نفس الكوميت أو الكوميت اللي بعده، بسطر واحد بس: التاريخ والصفحة والغلطة والإصلاح والهاش.

## ١) أخطاء اتصلحت

| التاريخ | الصفحة | الغلطة | الإصلاح | الكوميت |
|---|---|---|---|---|
| 2026-12-08 | `/`، `/ar/`، `/work/`، `/w/`، `/gallery/`، `/en/gallery/` | أرقام المشاريع كانت غلط: الرئيسية الإنجليزي ١٦ والعربي ١١ وزرار /work/ ١٦، والصح ٤٠ (٥ تطبيقات + ٢٤ موقع + ١١ ديمو)؛ و«أدوات صغيرة» ٤ والصح ٥؛ ووصف الميتا في `/` و`/ar/` لسه ١٦ | الأرقام بقت ٤٠ و٥ في الستة أماكن، والميتا اتحدّثت في الصفحتين، وفاصل الفوتر المكرر «· ·» اتشال من /work/ و/w/ | `39a7b1a` |
| 2026-12-08 | `/ar/` | عناوين الأقسام العربي كانت بتتقسم حرف حرف بالسكريبت، وتقسيم الحروف بيكسر وصل الحروف العربي فبتطلع متلخبطة («لكورسات ات تب دأأا النه اردة») | التقسيم بقى على مستوى الكلمة لما الكلمة عربي، والعناوين رجعت سليمة | `39a7b1a` |
| 2026-12-08 | `/cv/` | رقم الزيارات كان مكتوب ثابت 28,515 وبقى قديم مقارنة بعداد الشجرة (30,103) | الرقم بقى بيتقرا لايف من `giftree.pages.dev/api/stats` مع «30,000+» كاحتياطي لو الطلب فشل | `249b8d4` |
| 2026-12-08 | `/study/` | اللينك القديم كان بيرجع «الصفحة مش موجودة» | تحويل لـ `/ra-k7f3q9/` (و `/en/study/` → `/ra-k7f3q9/en/`) بصفحة تحويل ومدخل 301 في `_redirects` | `0ad7fec` |
| 2026-12-08 | كل الصفحات | حقوق الملكية كانت مكتوبة بأشكال مختلفة، وفيه صفحات من غير meta author ولا ربط بالمؤلف | فوتر موحّد: «© 2026 Remoon Esam — Egypt. All rights reserved.» وبالعربي في النسخ العربي، ولينك لصفحة الحقوق، وmeta author وcopyright في كل صفحة، وJSON-LD بيربط كل صفحة بـ Person | `6e0bffe` |
| 2026-12-08 | `/rights/` + `/en/rights/` | مفيش صفحة بتقول مين بيملك إيه وإيه المسموح | صفحة الحقوق والاستخدام: الملكية، المسموح من غير إذن، اللي محتاج إذن كتابي، الصفحات التجريبية، شغل العملاء، إثبات التاريخ، وتنبيه صريح إن مفيش تسجيل رسمي | `6e0bffe` |
| 2026-12-08 | `/demo-accessories/` | شبكة المنتجات بتقرأ أسماء الصور من قاعدة البيانات وهي لسه `.jpg`، فالصفحة كانت بتنزّل ١٢ صورة JPEG (٥٥٣ كيلو) فوق نسخ webp | التحويل بقى في الصفحة نفسها: أي `.jpg` بيتحوّل لنسخته `.webp`، والصفحة نزلت لحوالي ١٤٠ كيلو | `578e2b2` |
| 2026-12-08 | `/` | الرئيسية الإنجليزية كانت بتنزّل three.js (١٦٥ كيلو) على الموبايل زي /ar/ | اتوقف تحميلها على أي شاشة ≤٨٢٠px مع `?force3d` كاستثناء، والديسكتوب زي ما هو | `69368d3` |
| 2026-12-08 | كل صفحات `/term1/` | ملف الستيكرات (٢٣٤ كيلو) كان بيتحمّل في وقت الخمول في كل زيارة، والزائر ممكن ما يشوفش ولا ستيكر | بقى بيتحمّل لما ستيكر يظهر فعلًا، وجولة الترحيب بتستخدم صورة ٦ كيلو مكان الملف كله | `69368d3` |
| 2026-12-08 | `/market-baraka/`، `/wedding-qasr/` | الـpreload كان بيجبر الموبايل ينزّل صورة الهيرو بعرض ١٦٠٠px (٢٢٧-٢٥١ كيلو) بدل نسخة الموبايل | الـpreload بقى متجاوب (imagesrcset/imagesizes) والموبايل بينزّل نسخته بس | `69368d3` |
| 2026-12-08 | `/demo-accessories/`، `/en/demo-accessories/` | ١٢ صورة منتج JPEG بـ٣٩٥ كيلو | بقت webp بعرض ٤٠٠ وحجم ٩٠ كيلو، والصور نفسها ما اتغيرتش | `69368d3` |
| 2026-12-08 | `/term1/term2/` | ملف الستيكرات كان بيتحمّل مرتين (`?v=2` من جولة الترحيب و`?v=3` من الملف المشترك) = ٢٣٤ كيلو زيادة | التحميل المكرر اتشال، والصفحة نزلت من ١٧٣٥ لـ٤٤٠ كيلو | `85e4ead` |
| 2026-12-08 | `/ar/` | مكتبة three.js (١٧٠ كيلو) كانت بتتحمّل على الموبايل لمشهد 3D ناقص أصلاً (من غير antialias ولا كليك ولا شريط تقدّم) | المشهد مبقى ما بيتحمّلش على أي شاشة ≤٨٢٠px، و`?force3d` بيفتحه لو حبيت، والديسكتوب زي ما هو | `85e4ead` |
| 2026-12-08 | `/ar/` | ١٠ صور معاينة بعرض ٨٠٠px (١٦٨ كيلو) بتتعرض في كروت صغيرة | بقى ليها نسخة ٤٠٠px (٧١ كيلو) والموبايل بياخد الأصغر | `85e4ead` |
| 2026-12-08 | `/term1/term2/` | صفحة الترم التاني كانت بتنزّل ١.٣ ميجا ستيكرات (١٠ ملفات) عشان تعرض ستيكر واحد في جولة الترحيب | جولة الترحيب بقت تحمّل ملف الستيكرات الأول بس، والباقي بيتحمّل لما يظهر ستيكر فعلًا | `8e2e200` |
| 2026-12-08 | `/demo-cafe/`، `/en/demo-cafe/` | ١٦ صورة منيو JPEG بحجم ١.٥ ميجا | بقت webp بعرض ٤٨٠ وحجم ٣٤٩ كيلو | `8e2e200` |
| 2026-12-08 | `/portfolio/`، `/en/portfolio/`، `/rafeeq/`، `/ra-k7f3q9/` | عدّاد الزيارات: كان فيه رقم ثابت مكتوب في الصفحة (8,080) بيفضل ظاهر لو الطلب فشل، ومكانش فيه شرط إخفاء للأرقام الصغيرة، والنص في رفيق كان «زيارة» من غير ما يقول زيارات الموقع | الرقم الثابت اتشال والسطر بقى مخفي لحد ما يوصل رقم حقيقي، وأي رقم تحت ٢٠٠٠ مبقى ما بيتعرضش، والنص بقى «زيارات الموقع» | `f99d268` |
| 2026-12-08 | `/`، `/ar/` | أرقام المشاريع على الرئيسية كانت غلط: زرار البورتفوليو كان مكتوب عليه ١٦ مشروع والصح ٤٠ (٥ تطبيقات + ٢٤ موقع + ١١ ديمو)، وزرار «شوف الـ٤٠ مشروع» بيروح لـ/all-work/ اللي فيه ٣٥ مشروع | الزرارين بقوا «البورتفوليو — ٤٠ مشروع» و«شوف الخمسة وتلاتين مشروع»، ونفس التصحيح في النسخة الإنجليزية | `523eff2` |
| 2026-12-07 | /t/CODE | المسار النظيف كان بيرجع صفحة الخطأ واللينك بيمشي على # (بيتكسر في بيو انستجرام) | بقى بيفتح الشجرة في نفس الصفحة بالمسار النظيف | `5d880db` |
| 2026-12-07 | /rafeeq/sw.js | الـservice worker كان بيقدم نسخة قديمة من الصفحة فالإصلاح مش بيوصل | نسخة الكاش بقت v27 | `0dcaf13` |
| 2026-12-07 | /term1/ | ٥ عناوين h1 في نفس الصفحة (جولة الترحيب) | بقى h1 واحد والباقي h2 بنفس الشكل | `c5d96e1` |
| 2026-12-07 | /rafeeq/ | عنوانين h1 لنفس الصفحة، واحد منهم مخفي | بقى h1 واحد ظاهر | `c5d96e1` |
| 2026-12-07 | /en/demo-barber/, /en/demo-cafe/, /en/demo-clinic/, /en/demo-pharmacy/, /en/demo-realestate/ | صور الهيرو في النسخ الإنجليزية كانت بتطلب مسار نسبي فبيرجع 404 | بقت مسار مطلق لمجلد الديمو | `3036dbe` |
| 2026-12-07 | /term1/dash.html, /term1/term2/dash.html | زرار «لوحة الزيارات» في وضع المالك كان فيه مسافة جوه اللينك فمش بيفتح | اتصلح | `3036dbe` |
| 2026-12-07 | /reviews/, /en/reviews/ | preconnect للعدّاد مكرر وغلط في نفس الوسم | اتصلح | `3036dbe` |
| 2026-12-07 | /demo-realestate/panel.html | ٣ عناوين h1 في نفس الصفحة | بقى h1 واحد والباقي h2 بنفس الشكل | `3036dbe` |
| 2026-12-07 | صفحات الديمو | ٥٣ صورة ديمو بحجم ٤.٢MB | بقت webp بـ٢.٤MB | `fef943e` |
| 2026-12-07 | /rafeeq/ | أرقام التقييمات وتواريخها مش بتتبع لغة الواجهة | ظبطتها | `f5b41a5` |
| 2026-12-07 | /rafeeq/ | «بيحمّل» و«بيبعت» بالعربي في الوضع الإنجليزي | اتترجموا | `eb8d1fa` |
| 2026-12-07 | /demos/ | هيرو ds.css بيشاور على PNG | بقى webp | `c62a649` |
| 2026-12-07 | /rafeeq/ | الوضع الإنجليزي مش بيحترم data-en، وشيب الزيارات ولينكات الفوتر عربي | خليتهم يتبعوا لغة الواجهة | `c4a5e3e` |
| 2026-12-07 | /rafeeq/ | أسماء النجوم مش مفهومة لقارئ الشاشة بالإنجليزي | ضفت تسميات إنجليزية | `c326e31` |
| 2026-12-07 | ٢٠ صفحة /en/ | ٨٣ لينك داخلي بيخرج من /en/ للنسخة العربية (منها كروت codewithremoon وd-1d1a6a) | اتوجهوا للنسخ الإنجليزية، وسويتش اللغة والـCTA المقصود سايبهم زي ما هم | `be8597e` |
| 2026-12-07 | ٣٢ صفحة | رقمه الشخصي ظاهر في نص زرار واتساب | شلته من النص الظاهر، ولينك wa.me زي ما هو | `afa8544` |
| 2026-12-07 | premium.css (كل الصفحات) | لينكات الفوتر القانونية لازقة في حرف الشاشة على الموبايل | ضفت مساحة أمان | `9652fdd` |
| 2026-12-07 | صفحات الأغلفة | ٥ أغلفة og بحجم ١.٨MB PNG | بقت JPEG بـ١٨٧KB | `82db040` |
| 2026-12-07 | /en/codewithremoon/ · /portfolio/ | العنوان الطويل بيتقطع على الموبايل، ولينك PDF بيخرج بره شاشة ٣٢٠px | كسّرته وظبطت اللينك | `73d7964` |
| 2026-12-07 | ٦ صفحات عربية | hreflang مش متبادل، وعنوان /en/awwal-fani/ مكرر، وog:image ناقص في ٥ صفحات | اتصلحوا | `65c7450` |
| 2026-12-07 | /offer/ | صور المعرض كانت مقطوعة، مش الموقع كله ظاهر | الإطار بقى ١٦/١٠ (٢٩٨×١٨٦ ديسكتوب، ٤٥٤×٢٨٤ موبايل) والصورة كاملة | `6586599` |
| 2026-12-07 | ٢٤ صفحة | جملة «Website by Remoon» مش لينك | بقت لينك على /portfolio/ | `587fd60` |
| 2026-12-07 | /reviews/ | بلوك تقييمات ثابت مكرر مع اللي بيجي من قاعدة البيانات | شلت المكرر | `57e521f` |
| 2026-12-07 | /offer/ · كل الصفحات | بادج اللغة على الموبايل كان فوق المحتوى، وزرار واتساب في نافبار /offer/ بارتفاع مختلف عن باقي الأزرار | البادج بقى جزء من الهيدر مع مساحة محجوزة، وزرار واتساب بقى لينك نصي فكل الأزرار ٥٢px | `56840fd` |
| 2026-12-07 | /portfolio/ · /offer/ · / | شريط التنقل أطول من اللازم، صف الإحصائيات واقف غلط، أزرار الهيرو بارتفاعات مختلفة، مسافة زايدة حوالين إنستجرام، أزرار /offer/ مختلفة الارتفاع، لون الباليت مش مقروء، وبادج اللغة على / غامق وفوق المحتوى | ظبطت الارتفاعات والمسافات واللون، والباكدج دخل هيدر الصفحة | `4dc1b66` |
| 2026-12-07 | /tree/ | ver.txt كان لسه على 20261208BI-1 | رفعت ver.txt لآخر بناء بعد التزامن | `498f164` |
| 2026-12-07 | /changelog/ | hreflang عربي ناقص | ضفته | `4696139` |
| 2026-12-07 | /sitemap/ | كل اللينكات بنفس الاسم «Remoon Esam» | كل لينك بقى باسم صفحته الحقيقي | `297a19c` |
| 2026-12-07 | /rafeeq/ | placeholders نموذج الرأي بالعربي في الوضع الإنجليزي | بقت إنجليزي | `2758d62` |
| 2026-12-07 | /rafeeq/ | service worker قديم بيمنع التعديلات الإنجليزية توصّل للزائر الراجع | نسخة كاش جديدة | `1e50f0e` |
| 2026-12-07 | /en/codewithremoon/ | العنوان والوصف أطول من حدود جوجل | قصّرتهم | `0dd0f0b` |
| 2026-12-07 | /contact/ | مفيش خانة ميزانية اختيارية في الرسالة | ضفتها وبتوصل في رسالة واتساب | `0bd2ab1` |
| 2026-12-07 | /faq/ | ترتيب العناوين بيقفز من h1 لـh3 | الأسئلة بقت h2 بنفس الشكل | `0b9eb72` |
| 2026-12-07 | /en/sites/ · /changelog/ · /status/ · /thanks/ | JSON-LD مكسور على /en/sites/، وhreflang بـ?lang= غلط | صلحت الـJSON-LD وشلت الـhreflang الغلط وشلت /gallery/ من السايت ماب | `00b43bc` |
| 2026-12-08 | /tree/ و /rafeeq/ | الصفحتين كان فيهم frame-buster خارجي بس (/fb.js) والـCSP بيمنع أي inline، فسكانر الأمان شافهم من غير حماية | الـbuster بقى inline في أول الـbody مع sha256 مضاف لـscript-src في الـCSP، و`treeharden.py` بيعيد حقن الاتنين بعد كل مزامنة | `61cbdb5` |

| 2026-12-07 | /en/portfolio/ (النسخة الجديدة) | لينك ملف الأعمال PDF كان بيوّدي على /en/portfolio/Remoon_Esam_Portfolio.pdf وهو مش موجود (404). النسخة القديمة المنشورة مفيهاش اللينك ده، فالعيب كان هيظهر أول ما الجديدة تتنشر | اللينك بقى على /portfolio/Remoon_Esam_Portfolio.pdf اللي شغال 200 | (في نسخة البورتفوليو الجديدة) |
| 2026-12-07 | /ra-k7f3q9/ | الصفحة مكانتش بتحمّل راوتر اللغة أصلاً، فالزائر الأجنبي بيفضل على النسخة العربية | ضفت lang.js: الأجنبي بيتحوّل على /ra-k7f3q9/en/ والمصري بيفضل عربي، متأكد منه لايف من IP أمريكي وبـ?geo=EG | `90b7ef2` |
عدد الأخطاء المسجلة: **28**
| 2026-12-08 | /demo-premium/accounting.html, /demo-premium/salon.html, /demo-premium/travel.html, /demo-premium/sweets.html | رقم التليفون الظاهر على الصفحة هو +20 122 335 2462 لكن اللينك كان بيعمل dial لـ tel:+201000000000 (رقم وهمي)، فأي حد يضغط الرقم من موبايله بيتصل برقم مش موجود | اللينك بقى tel:+201223352462 زي الرقم المكتوب بالظبط | `8a0082c` |
| 2026-12-08 | ٥٢ صفحة (كل مواقع العملاء والديمو + /faq/ و/en/faq/) | رقم تليفون وهمي «0100 000 0000» و«+20 100 000 0000» في ٨٠ مكان: ظاهر على الصفحات وفي بيانات JSON-LD، ولينك واتساب في لوحة demo-realestate كان بيروح على wa.me/20100000000 (رقم مش موجود). وأسوأ حاجة: /faq/ كان بيقول للزائر «تواصل على واتساب على رقم 0100 000 0000» | الرقم بقى 0122 335 2462 و+20 122 335 2462 في كل مكان، ولينك الواتساب بقى 201223352462؛ وصفحات demo-clinic وdemo-restaurant (عربي وإنجليزي) بقى عندها رقم حقيقي بـtel: ولينك واتساب زي باقي الديمو | `b31a7c2` |
| 2026-12-08 | /_backup/ (١٠٣ ملف) | المجلد كان جوه الريبو ومفيهوش أي لينك بيوصله، وفيه نسخة قديمة من صفحات فيها رقم تليفون شخص تاني ورقم وإيميل قديمين. اتأكدت إنه مكانش متاح للعامة أصلاً: مفيش `.nojekyll` في الريبو، وGitHub Pages بيعمل Jekyll build ومبينشرش أي مسار بيبدأ بـ`_` (اتأكدت على /_drafts/ برضه 404) | اتشمسح بالكامل من الريبو للنضافة (التاريخ في git محفوظ لو احتاجه)، واتكتب في README إن النسخ الاحتياطية مبتتحطش جوه ريبو منشور | `ab1cd7e` |
| 2026-12-08 | /new/, /portfolio-v2/, /demo-cafe-v2/, /fx-preview/, /all-work-fx/, /hairline-preview/ | ست نسخ قديمة أو مكررة من صفحات شغالة، كلها حيّة على الدومين ومفيش أي لينك بيوصلها، منها ٤ canonical بتاعهم بيشاور على الصفحة الأصلية (demo-cafe وall-work) | اتشالوا من الريبو، فبقوا 404 بدل ما يفضلوا نسخ قديمة متاحة بالمسار | `0746222` |
| 2026-12-08 | ٤٨ صفحة ديمو (كل مواقع الأنشطة الوهمية + demo-premium الخمسة + d-1d1a6a، عربي وإنجليزي) | الديمو كان شايل رقم تليفونه الحقيقي في النص وفي `telephone` جوه JSON-LD، يعني جوجل كان بيتعلم إن كافيه وهمي رقمه رقم ريمون الشخصي | الرقم اتشال من النص ومن JSON-LD (١٧ بلوك) ومن كل لينك `tel:`، والبديل الوحيد بقى لينك واتساب على رقمه؛ صفحاته هو (/faq/ /contact/ /cv/ /about/ /remoon-esam/ /thanks/ والهوم) سايب فيها الرقم الحقيقي ولينك tel | `c124c5a` |
| 2026-12-08 | ٤١ صفحة (كل صفحات term1 وموقع مذاكرة) | بيانات schema.org كانت بتقول لجوجل إن صفحة ريمون الشخصية هي /pf-q7m2x9k4/ — وهي صفحة تحويل «الصفحة انتقلت»، ومكررة كمان جوّه sameAs مع الدومين نفسه | الـ`url` بقى https://remoon.is-a.dev/ والنسخة المكررة اتشالت من sameAs؛ ١٩٧ بلوك ld+json اتفحصوا بعد التعديل وكلهم JSON سليم | `cc63401` |
| 2026-12-08 | /portfolio/ و/en/portfolio/ | كارت «صالون حلاقة» كان متصدّر بمقاس 2432×1520 وحجم ١٤٤ كيلو، وخمس كروت جنبه كلهم 720×450 بين ١٢ و٢٨ كيلو — يعني ٤٥٪ من وزن صور الصفحة اللي بيعرضها لأصحاب الشغل. وكارت تاني (counter.webp) كان مكتوب في الـHTML إنه 2432×1520 وهو أصلاً 528×330 | الصورة بقت 720×450 بجودة ٨٤ = ٣٢ كيلو (أخف ٧٨٪ ومطابقة لباقي الكروت)، ومقاسات الكارتين في الـHTML اتظبطت على المقاس الحقيقي | `0040e5e` |

| 2026-12-08 | /w/, /work/, /work-preview/ | ١١ صورة مكتوب في الـHTML إن مقاسها غير مقاسها الحقيقي (مثال: 720×3450 لصورة 640×400)، فالمتصفح بيحجز مساحة غلط للصورة قبل ما تتحمل والصفحة بتتنط | المقاسات اتظبطت على المقاس الحقيقي، وفحص الموقع كله بقى يقول ٠ صورة بمقاس غلط | `faf968f` |

| 2026-12-08 | /portfolio/ | الوصف اللي بيظهر في جوجل كان بيقول «مواقع عربية تفتح بسرعة على الموبايل»، والكلام ده ريمون طلب إنه يختفي من الأوصاف | الوصف وog:description بقوا «بورتفوليو ريمون عصام (Remoon Esam): ٥ تطبيقات، و٢٤ موقع لنشاطات حقيقية، و١١ نموذج تصميم — صور وروابط لكل مشروع»، والنسخة الإنجليزي (data-en) اتحدّثت بنفس المعنى | `d3cdaea` |
| 2026-12-08 | /ar/ | جملة الهيرو كانت بتقول «مواقع عربية سريعة وواضحة للمحلات» وجوجل كان بياخد الوصف منها | بقت «أصمّم وأبني مواقع عربية للمحلات والمشاريع الصغيرة» | `d3cdaea` |

| 2026-12-08 | /portfolio/ | جملة الهيرو كانت «مواقع عربية تفتح بسرعة على الموبايل» والكلمة دي ريمون طلب إنها تختفي | بقت «بصمّم وأبني مواقع عربية تشتغل على الموبايل، والطلب فيها على واتساب على طول» (ونفس التعديل في data-en)، والبورتفوليو PDF اتعمل من جديد بنفس الضغط: 527,546 بايت | `3c72939` |
| 2026-12-08 | /guides/phone-first-whatsapp/ | سكرول أفقي على 320px: عنصر code فيه لينك wa.me طويل مش بيتكسر، ولينك التخطي .skip كان متحدد بمكانه خارج صندوق الشاشة | code بقى overflow-wrap:anywhere، و.skip في حالة عدم التركيز بقى 1×1 مثبّت عند 0,0 بـclip-path (مش بره الشاشة) | `3c72939` |
| 2026-12-08 | /gallery/v4-ar.html | «مواقع سريعة وواضحة للمحلات» — نفس كلمة «سريعة» اللي اتشالت من الأوصاف | بقت «مواقع واضحة للمحلات والمشاريع الصغيرة» | `3c72939` |
| 2026-12-09 | `/en/all-work/` | كارت «Al-Baraka Market» كان بيودّي على `/market-baraka/` العربي رغم إن النسخة الإنجليزية موجودة | اللينك بقى `/en/market-baraka/` | `8f8dca3` |

## ٢) إضافات وتحسينات

| التاريخ | الصفحة | اللي اتعمل | الكوميت |
|---|---|---|---|
| 2026-12-08 | `/offer/`، `/en/offer/` | بيانات Service منظمة (JSON-LD): مقدّم الخدمة Remoon Esam، منطقة الخدمة «مصر»، والخدمتين بنفس الأسعار المكتوبة على الصفحة (٢٥٠٠ و٤٠٠٠ جنيه) — مفيش أي رقم أو وعد جديد | `374f69c` |
| 2026-12-08 | `/` | صور الهوم كانت ١٢٠٠×٧٥٠ وأثقل من اللازم؛ ١٠ كروت بقت ٨٠٠×٥٠٠ وصورة اليوم ١٢٠٠×٧٥٠ (نفس الصورة، جودة ٧٨–٨٠، مش ظاهر أي فرق) — وزن الصفحة نزل ١٣١ كيلوبايت (٤٨٠ ← ٣٤٩) والشكل زي ما هو | `374f69c` |
| 2026-12-08 | `/tree/`، `/youth-meeting/` | ٤ وسوم img مكانش فيهم width و height، فالصفحة كانت بتتحرك أثناء التحميل (CLS)؛ اتحددوا بمقاساتهم الحقيقية (٣٤٠×٤٥٣ و٥١٢×٥١٢). `/youth-meeting/` اتصلحت مباشرة، و`/tree/` لازم تتصلح من `.github/treeharden.py` لأن الـtree-sync بيسحب الملف من جديد كل push وكل ٦ ساعات، فالإصلاح المباشر كان بيتمسح | `374f69c` + treeharden |
| 2026-12-08 | /guides/shop-site/, /guides/slow-site/, /guides/visible-on-google/ | التلات أدلة مكانش فيهم ولا لينك للدليل الجديد، و/guides/shop-site/ مكانش فيه قسم «اقرا كمان» أصلاً | اتضاف لينك للدليل الجديد في التلاتة، وقسم «اقرا كمان» كامل في /guides/shop-site/ فيه الدليل الجديد والباقي | `74f4ad3` |
| 2026-12-08 | /, /ar/ | مكانش فيهم لينك ظاهر للبورتفوليو في الهيرو (على /ar/ كان في الفوتر بس) | زرار بورتفوليو في هيرو الصفحتين: «Portfolio — 16 projects» على / و«البورتفوليو — ١٦ مشروع» على /ar/ | `d3cdaea` |
| 2026-12-08 | /portfolio/Remoon_Esam_Portfolio.pdf | الملف كان 2,728,088 بايت لصفحتين، لأن الصور جوّاه كانت PNG (ست صور ديمو داخلة 720×450 خام)، وده تقيل يتبعت واتساب أو إيميل | الصور بقت JPEG بمقاسات مناسبة للمقاس اللي بتتعرض بيه (٣٨٠ بكسل للتطبيقات و٥٢٠ للديمو)، والحجم بقى 527,589 بايت (٨١٪ أقل) بنفس المحتوى والـ١٥ لينك القابلين للضغط | `69adccf` |
| 2026-12-08 | /guides/phone-first-whatsapp/ | دليل جديد لصاحب محل صغير في مصر: ليه الموقع يتبني من الموبايل الأول، إزاي زرار واتساب يبعت الطلب كامل بدل شات فاضي (شكل لينك wa.me الصح برقم مصري)، وإيه الحاجات اللي بتضيّع الطلبات على التليفون؛ بيانات Article منظمة، ومربوط من /guides/ و/sites/ وفي sitemap.xml | `3797522` |
| 2026-12-08 | /portfolio/Remoon_Esam_Portfolio.pdf, /cv/2-Remoon_Esam_CV_ar.pdf, /cv/1-Remoon_Esam_CV_en.pdf | البورتفوليو والسيرتين اتعملوا من الأول من محتوى صفحاتهم المنشورة: البورتفوليو ٢ صفحة A4 بـ١٥ لينك كله قابل للضغط (القديم كان صفحة واحدة و٠ لينكات)، وكل سيرة صفحة واحدة بلينكات قابلة للضغط | `faf968f` |
| 2026-12-08 | /portfolio/, /en/portfolio/ | زرار «تحميل البورتفوليو PDF» في الهيرو، عربي وإنجليزي | `faf968f` |
| 2026-12-07 | /.github/ | Enhance security scan for service_role JWT detection | `7744f19` |
| 2026-12-07 | /.github/ | Update security scan workflow with service_role check | `f1dcab7` |
| 2026-12-07 | /portfolio-v2/ | portfolio v2: number sits above the project title | `a54c481` |
| 2026-12-07 | /portfolio-v2/ | portfolio v2: project numbers sit next to the title on mobile | `8d472e4` |
| 2026-12-07 | /portfolio-v2/ | portfolio v2 draft: 6 real projects + separate design samples, noindex preview | `60f3394` |
| 2026-12-07 | /sitemap/, /sites/ | add an HTML sitemap page listing all 69 pages | `fd48553` |
| 2026-12-07 | /reviews/ | reviews page: show the 3 real published rafeeq reviews as static cards | `e49242e` |
| 2026-12-07 | /codewithremoon/, /demo-premium/, /offer/, /sites/ +1 | hide personal number in visible text on /thanks/ and salon demo, FAQPage schema, reviews links in offer/sites footers, free-courses line | `66df543` |
| 2026-12-07 | /en/ | en/codewithremoon: English CTA label | `ba1bf2d` |
| 2026-12-07 | /en/ | en/codewithremoon: make the WhatsApp line look like a link | `9e24fa9` |
| 2026-12-07 | /changelog/, /cv/, /en/, /faq/ +4 | CSP: allow remoon-geo.pages.dev in connect-src on 9 pages | `aa9bb37` |
| 2026-12-07 | /en/, /index.html/, /portfolio/, /sitemap.xml/ | en/codewithremoon: English intro page; portfolio ItemList JSON-LD; home link to /portfolio/ | `d7b08b1` |
| 2026-12-07 | /en/ | en/awwal-fani: section grid override only on wide screens | `dcbd83a` |
| 2026-12-07 | /en/ | en/awwal-fani: gold CTA button and a 28/72 section grid | `2199529` |
| 2026-12-07 | /en/ | en/awwal-fani: wrap the section body so the two-column layout holds | `66b1d73` |
| 2026-12-07 | /en/ | en/awwal-fani: visible section and gold CTA | `2e680ff` |
| 2026-12-07 | /en/ | en/awwal-fani: drop lang.js so the English page does not redirect | `a2e9f30` |
| 2026-12-07 | /en/ | en/awwal-fani: rebuild on the /en/ template (nav, hero, section, full footer) | `269f9b1` |
| 2026-12-07 | /en/ | en/awwal-fani: footer links follow the page style | `bce1d55` |
| 2026-12-07 | /en/ | en/awwal-fani: english meta and no login script | `e8c937a` |
| 2026-12-07 | /en/ | en/awwal-fani: keep the page's own styling, drop the login script | `a6f559f` |
| 2026-12-07 | /awwal-fani/, /en/ | en/awwal-fani: English intro page for the gated study app | `0ed343a` |
| 2026-12-07 | /en/ | en/d-1d1a6a: keep English defaults (remote config is Arabic-only) | `a2c97a9` |
| 2026-12-07 | /d-1d1a6a/, /en/ | en/d-1d1a6a: English twin of the delivery demo + hreflang | `0fb0f6b` |
| 2026-12-07 | /en/ | en/gallery: drop lang.js so the English twin does not redirect to Arabic | `9bf863c` |
| 2026-12-07 | /en/, /gallery/ | en/gallery: English twin + hreflang | `db1b84c` |
| 2026-12-07 | /changelog/, /en/, /sitemap.xml/ | en/changelog: English twin + hreflang + sitemap | `4559bbb` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: 101-question lesson set (4 options each), new index, cache-bust ?v=20261207e | `8f295ad` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: fix final exam ReferenceError (app.js md5 6f6ccfe7) | `55093f7` |
| 2026-12-07 | /en/ | en: footer links to /en/sites/, /en/cv/, /en/remoon-esam/ (Arabic switch untouched) | `94a54d0` |
| 2026-12-07 | /en/ | en: footer Terms/Privacy links point to the English pages (20 pages) | `1c362c8` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: watermark T no longer fixed over lesson text (absolute, top-right, smaller) | `3858924` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9/en: 10 English course pages (batch 3, balanced answer positions) | `7eda5dd` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: version the app, lessons, audio map and stylesheet URLs; drop three duplicate audio files | `573b5cd` |
| 2026-12-07 | /en/, /ra-k7f3q9/ | Descriptions under 160 chars on 11 pages so Google stops truncating them | `5e32a3d` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9 batch 2: replace the six PowerPoint audio files and remove the Arabic strings from the English pages | `e3fcdaf` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: platform fixes (app, lessons, audio map, index) and remove the 87 legacy mp3 copies at the site root | `26360ef` |
| 2026-12-07 | /en/ | EN CV page: stats match the live site | `2fff4e7` |
| 2026-12-07 | /cv/ | CV page: stats match the live site (24 business sites, 11 demos) | `d54fd54` |
| 2026-12-07 | /en/, /guides/, /reviews/, /terms/ | language links between the Arabic pages and their English twins | `596b21d` |
| 2026-12-07 | /en/ | English demo pages: point their stylesheet, font and image refs at the Arabic demo folders (50 refs, all 404 before) | `f83bf44` |
| 2026-12-07 | /cv/ | CV: new Arabic and English PDFs | `fcf96eb` |
| 2026-12-07 | /en/, /reviews/, /sitemap.xml/ | en: English twin for the reviews page (translated UI and site names) | `7c11fa4` |
| 2026-12-07 | /en/, /guides/, /sitemap.xml/, /terms/ | en: English twins for the guides index, the shop-site guide and the terms page; hreflang on both sides and sitemap entries | `bb9caaa` |
| 2026-12-07 | /d-1d1a6a/, /demo-barber/, /demo-cafe/, /demo-clinic/ +6 | Demo sites: personal number back to the placeholder in visible text, tel: links and JSON-LD telephone (20 files) | `4b47569` |
| 2026-12-07 | /codewithremoon/, /demo-barber/, /demo-clinic/, /demo-clothing/ +7 | a11y+SEO: real width/height on 28 images, page-specific descriptions on 5 indexable pages, shorter course titles, aria-label on icon buttons | `a9f3de6` |
| 2026-12-07 | /rafeeq/ | rafeeq: let the hero subtitle use two lines on phones so it is not cut off at 320px | `2fc7418` |
| 2026-12-07 | /changelog/, /faq/, /gallery/, /status/ | gallery: add the missing description and social tags; clearer titles on faq, status and changelog | `897679a` |
| 2026-12-07 | /en/ | en/portfolio and en/all-work: point every link that has an English twin at its /en/ page | `72ff8fe` |
| 2026-12-07 | /index.html/ | home: pull the portfolio link back out, it landed on top of the work section head | `0821b77` |
| 2026-12-07 | /index.html/ | home: put the portfolio link on its own line under the Selected work head instead of inside the flex row | `cf7dc68` |
| 2026-12-07 | /index.html/, /work/ | internal links to /portfolio/ from the home Selected work head and from /work/ | `41a6a7b` |
| 2026-12-07 | /about/, /ar/, /cv/, /en/ +1 | SEO: drop kafiil from every about graph, shared person id and knowsAbout, portfolio link in six footers, cv title wording back | `371d626` |
| 2026-12-07 | /en/, /index.html/ | SEO follow-up: spec JSON-LD on home, shared person @id + knowsAbout on about, en/ title and description, portfolio link in the footer of six pages | `344f933` |
| 2026-12-07 | /about/, /all-work/, /ar/, /cv/ +4 | SEO: new titles and descriptions for the 8 main pages, Person+WebSite+ProfilePage on home, Person on portfolio, drop kafiil from sameAs | `6e00960` |
| 2026-12-07 | /demo-accessories/, /demo-clothing/, /en/, /status/ | add a static WhatsApp contact button with the prefilled message to /status/ and the four accessories and clothing demo pages | `9eeacf3` |
| 2026-12-07 | /index.html/ | home: render the soft hero light field at a lower backing resolution (it is a blur, no visible change) and full resolution only for the card scene | `663d8fe` |
| 2026-12-07 | /index.html/ | home: start the 3D when idle, build the card scene only when the work section is near, lighter pixel ratio, leave a weak GPU sooner | `89315f8` |
| 2026-12-07 | /rafeeq/ | rafeeq: reserve the app height inline so the shell filling in cannot shift the page | `582277b` |
| 2026-12-07 | /about/, /all-work/, /ar/, /changelog/ +15 | perf: stop per-frame layout reads on home (marquee, progress bar, 3D loop), reserve rafeeq app height, keep the language pill from growing the header | `dd416f4` |
| 2026-12-07 | /ra-k7f3q9/ | Today Skill English page: the last three Arabic strings (switcher label, Arabic-version link, tracking note) | `e2f1382` |
| 2026-12-07 | /rafeeq/ | rafeeq: English twin for the shell strings, hreflang, lang.js cache bump | `f875e67` |
| 2026-12-07 | /en/ | en/demo-realestate: English prefilled WhatsApp messages instead of Arabic ones | `0c48a3e` |
| 2026-12-07 | /contact/, /cv/, /demo-barber/, /demo-cafe/ +6 | restore the prefilled WhatsApp text on the CTA blocks (Arabic pages in Arabic, /en/ pages in English) | `aee49e8` |
| 2026-12-07 | /cv/ | cv: the page's own switcher also swaps image alt text | `4c2d8cb` |
| 2026-12-07 | /cv/ | cv: English alt text for the six project screenshots | `5b3cbc0` |
| 2026-12-07 | /cv/ | cv: the page's own language script re-reads the DOM so the credit block and the name link switch too | `89986ff` |
| 2026-12-07 | /about/, /all-work/, /ar/, /changelog/ +14 | lang.js v11: alt-only elements are part of the swap and the late sweep | `76cf67b` |
| 2026-12-07 | /gallery/ | gallery: the percentage stat follows the page language too | `2aa28b0` |
| 2026-12-07 | /about/, /all-work/, /ar/, /changelog/ +14 | lang.js v10: alt text swaps and a mutation sweep for blocks built after load; gallery: English alts and Latin counter placeholders | `aa39914` |
| 2026-12-07 | /gallery/ | gallery: counters use Latin digits when the page is English | `f078c12` |
| 2026-12-07 | /gallery/, /sitemap.xml/ | gallery: full English twin in place (86 data-en strings), lang.js, hreflang, sitemap, and the stat counters stop printing Arabic-Indic digits in English | `9ec9ea0` |
| 2026-12-07 | /about/, /all-work/, /ar/, /changelog/ +13 | lang.js: sweep for blocks that appear after the first swap (v9) | `352f578` |
| 2026-12-07 | /all-work/, /en/ | all-work: thumbnails show the full screenshot at their own height, no crop and no empty band | `f13d82d` |
| 2026-12-07 | /all-work/, /en/ | all-work: thumbnails show the whole screenshot instead of cropping the site name off the edge | `9276c8c` |
| 2026-12-07 | /all-work/, /awwal-fani/, /codewithremoon/, /contact/ +19 | remove the floating WhatsApp bar from every page (it covered text while scrolling); all-work: the featured-work link sits in a flex row with a real gap from the button | `b3f7121` |
| 2026-12-07 | /all-work/, /en/ | all-work: featured-work link takes its own line under the WhatsApp button | `c49a653` |
| 2026-12-07 | /all-work/, /en/ | all-work: the featured-work link sits on its own line instead of touching the WhatsApp button | `be64dce` |
| 2026-12-07 | /sites/ | sites: drop the breadcrumb arrow that renders as a dash on the English page | `9d57f99` |
| 2026-12-07 | /cv/ | cv: the visitor counter stops printing Arabic-Indic digits on the English page | `dbdab2e` |
| 2026-12-07 | /all-work/, /cv/, /en/, /offer/ +1 | fix visible defects on the four priority pages: offer floating bar over the hero buttons, duplicated name on the CV, breadcrumb arrows that render as a dash, all-work grid overflow and the featured link touching the WhatsApp button | `b504399` |
| 2026-12-07 | /awwal-fani/, /changelog/, /codewithremoon/, /contact/ +25 | reviews: English labels also when the page itself is English (no data-lang needed) | `85b6ca8` |
| 2026-12-07 | /all-work/ | all-work: footer credit carries an English twin | `7ac3b97` |
| 2026-12-07 | /all-work/ | all-work: English twin for all 142 strings | `de40b2f` |
| 2026-12-07 | /sites/ | sites: English twin for all 107 strings | `3b71bc7` |
| 2026-12-07 | /cv/ | cv: English twin for every remaining string (project cards, credits, title) | `821f367` |
| 2026-12-07 | /about/, /all-work/, /ar/, /changelog/ +13 | offer: full English twin (123 data-en strings), title/meta follow the language; lang.js swaps title and meta | `22b5fcc` |
| 2026-12-07 | /status/ | status: restore the month lookup in the date render (regression from the language hook) | `1a907c2` |
| 2026-12-07 | /contact-cta.js/, /status/ | English pages: Rafeeq + author name carry data-en, and the WhatsApp CTA follows a language switch | `48ef76b` |
| 2026-12-07 | /changelog/, /lang.js/, /status/, /thanks/ | lang.js: register the widget-language hook before the routing early-returns; status re-renders dates when the language changes | `7a73bfc` |
| 2026-12-07 | /ra-k7f3q9/ | ra-k7f3q9: publish English job-search course with hub card and sitemap line; fix wrong Word JSON-LD on freelance, safety and canva and move it into head | `f94e0bf` |
| 2026-12-07 | /changelog/, /status/, /thanks/ | lang.js: v6 for the widget-language hook | `7980a3d` |
| 2026-12-07 | /changelog/, /status/, /thanks/ | lang.js: bump to v5 so the widget-language hook reaches browsers | `9001ef8` |
| 2026-12-07 | /lang.js/, /status/ | en: status lead and month names in English; lang.js tells widgets the language changed and reloads the reviews block | `5095d15` |
| 2026-12-07 | /changelog/, /status/, /thanks/ | en: thanks, status and changelog get real English text (data-en), language pill, hreflang | `45c63ec` |
| 2026-12-07 | /en/ | en: share card on the /en/ redirect page | `b6f0a46` |
| 2026-12-07 | /og-portfolio.jpg/ | og: new designed portfolio cover replaces the homepage screenshot | `313e98c` |
| 2026-12-07 | /og-portfolio.html/ | og: portfolio cover subtitle fits in two balanced lines | `33db659` |
| 2026-12-07 | /codewithremoon/, /og-portfolio.html/, /rafeeq/, /youth-meeting/ | og: portfolio cover source; point codewithremoon, rafeeq and youth-meeting at their new covers | `10a8423` |
| 2026-12-07 | /awwal-fani/, /codewithremoon/, /rafeeq/, /youth-meeting/ | og: new 1200x630 covers for awwal-fani (badge clearance fixed), codewithremoon, rafeeq, youth-meeting | `f058243` |
| 2026-12-07 | /awwal-fani/, /codewithremoon/, /rafeeq/, /youth-meeting/ | og: fix awwal-fani badge clearance and add 1200x630 cover sources for codewithremoon, rafeeq, youth-meeting | `b9803a4` |
| 2026-12-07 | /404.html/, /404/, /about/, /accounting-tawazon/ +76 | seo: keep the github.io copy out of search (noindex+nofollow and canonical to the real domain, applied only when host ends with github.io) | `d415176` |
| 2026-12-07 | /ar/, /awwal-fani/, /gallery/, /index.html/ +2 | og: own cover for awwal-fani, Today Skill cover on the Arabic home, portfolio cover for home/ar/gallery/offer | `c9a8352` |
| 2026-12-07 | /awwal-fani/ | awwal-fani: og cover typography pass | `93d918c` |
| 2026-12-07 | /awwal-fani/ | awwal-fani: add 1200x630 og cover source page | `a264a8a` |
| 2026-12-07 | /accounting-tawazon/, /cafe-hikaya/, /cargo-sprint/, /demo-accessories/ +17 | a46 demos: version the shared mobile script (?v=45) so browsers pick up the fix immediately | `fff1dbe` |
| 2026-12-07 | /demo-mobile.js/ | a45 demos: legal links get WCAG-AA contrast on any footer background (computed at runtime), kept at all widths | `7bdb81f` |
| 2026-12-07 | /demo-mobile.js/ | a44 demos: mobile footer bottom padding no longer reserves space for hidden floats; legal links full contrast and underlined | `34c813c` |
| 2026-12-07 | /demo-mobile.js/ | a43c mobile: robust visibility check + self-contained footer WhatsApp fallback styles | `363c86a` |
| 2026-12-07 | /app.css/, /demo-mobile.js/ | a43b mobile footer WhatsApp fallback for demo pages without a header/footer CTA | `cfb46b7` |
| 2026-12-07 | /accounting-tawazon/, /cafe-hikaya/, /cargo-sprint/, /demo-accessories/ +18 | a43 mobile: no floating UI over content on any demo page (<=560px); demo-mobile.js hides fixed WhatsApp bubbles, back-to-top and live-site badge, WhatsApp stays in header/footer | `05cb9e9` |
| 2026-12-07 | /demo-restaurant/, /en/ | a42: restaurant demo - solid header, no floating buttons over content on phones | `e145a6f` |
| 2026-12-07 | /demo-restaurant/, /en/ | a41: restaurant demo - badge clears the dish name, floats clear the last card | `e6aaf53` |
| 2026-12-07 | /en/ | a40: en/demo-restaurant cairo font absolute path (404 fix) | `32de5ed` |
| 2026-12-07 | /ar/, /index.html/ | a39: home page links to /all-work/ in both languages | `f73fb3b` |
| 2026-12-07 | /contact/, /en/ | a38: contact form errors visible - red text, red field border, exclamation mark | `327d0dd` |
| 2026-12-07 | /.github/, /en/, /tree/ | a37: en/contact reviews widget in English, tree version check points at giftree | `0f42f10` |
| 2026-12-07 | /all-work/, /cv/, /en/, /new/ +3 | a36: cache /stats reads in sessionStorage for 60s (cuts D1 row reads, counting untouched) | `991f5f1` |
| 2026-12-07 | /en/, /portfolio/ | a35: mobile nav row inside 12px margins, chips centered | `ce0b6db` |
| 2026-12-07 | /en/, /portfolio/ | a34: mobile chips extra horizontal slack so Arabic labels never clip | `e99c777` |
| 2026-12-07 | /en/, /portfolio/ | a33: mobile chips - remove glow sweep overlap, roomier labels | `c996038` |
| 2026-12-07 | /en/, /portfolio/ | a32: force mobile nav wrap + no x-overflow, chips full text | `1bdcaac` |
| 2026-12-07 | /en/, /portfolio/ | a31: mobile nav wraps, chips full width row, 44px targets | `42157cf` |
| 2026-12-07 | /en/, /portfolio/ | portfolio: force the nav chips to keep their full width on the Arabic page too | `bfe7d17` |
| 2026-12-07 | /en/, /portfolio/ | portfolio: nav chips keep their full text instead of shrinking and clipping (the row scrolls) | `f66b71f` |
| 2026-12-07 | /en/, /portfolio/ | portfolio: stop the nav chip clipping the last letter, and keep the language button out of the way on phones | `d0d5cf9` |
| 2026-12-07 | /all-work/ | all-work: real per-project detail (sections on each page, RTL, mobile-ready) so the page is not a thin copy of the portfolio | `2136816` |
| 2026-12-07 | /en/, /portfolio/ | portfolio: leave room at the bottom on phones so the language button stops covering the buttons | `fe9042c` |
| 2026-12-07 | /en/ | en: the language switcher reads AR on every English page (no Arabic text left in the English version) | `63e4db5` |
| 2026-12-07 | /demo-clothing/, /en/ | demo-clothing: let the announcement bar wrap on narrow screens (4px horizontal scroll at 320) | `3d9d5c9` |
| 2026-12-07 | /.github/, /demo-cafe/, /en/, /fonts/ +1 | fix: en/contact form script, en/demo-restaurant assets and menu key, rafeeq country CORS, /new Arabic font, tree API endpoints absolute, demo-cafe/en stub | `40dba68` |
| 2026-12-07 | /lang.js/ | lang: the language button reads AR on English pages so the English version carries no Arabic text | `d96e5db` |
| 2026-12-07 | /portfolio/, /en/portfolio/ | portfolio: rebuild — 6 real projects with real screenshots plus 10 design samples, live visit numbers from our own counter, and 2x2 stats on phones | `6bc2abe` |
| 2026-12-07 | /about/, /all-work/, /awwal-fani/, /changelog/ +30 | portfolio: remove all prices from /portfolio/ and /en/portfolio/, finish English swap coverage, point every counter at the live host | `1c6e3fc` |
| 2026-12-07 | /_backup/2026-12-04/demo-dental-alt/ | backup: the dental-alt README said it was live, but it is parked under _backup so Pages never served it; the line now says so and points at /demo-dental/ | `0c54049` |
| 2026-12-07 | /demo-accessories/, /demo-clothing/, /en/demo-accessories/, /en/demo-clothing/ | demo: the two storefront demos were a phone-width strip on desktop; they now fill a 1180px storefront with a four-up product grid | `a1c8fc1` |
| 2026-12-07 | /demo-pharmacy/, /en/demo-pharmacy/, /new/ | fix: a second title and description tag on the pharmacy demos and /new/ (duplicates the browser ignores) | `a1c8fc1` |
| 2026-12-07 | /portfolio/, /en/portfolio/ | portfolio: the nav shipped its own English link while the script added a second chip beside it; the page link now counts as the switcher | `f3b870d` |
| 2026-12-07 | /terms/, /privacy/ | readability: links inside the legal pages were the browser's default blue on a dark page (2:1 contrast) | `6e79fcc` |
| 2026-12-07 | /, /ar/, /accounting-tawazon/, /demo-clinic/ | readability: small section labels on the homepage, the orange section labels on the accounting page (1.75:1 on white), and a soft edge on the clinic portrait so the studio backdrop stops fighting the dark theme | `6e79fcc` |
| 2026-12-07 | /sites/, /en/sites/, /work/ | sites: a three-up gallery on desktop instead of a 248px column; /work/ takes the site's gold accent instead of its old teal | `e87f087` |
| 2026-12-07 | /demo-cafe/, /en/demo-cafe/ | demo-cafe: the smallest labels step up a size on desktop | `e5042dd` |
| 2026-12-08 | /index.html/, /en/ | home: the English page sent its visitor to the Arabic portfolio behind an Arabic button; it now links to /en/portfolio/ with an English label | `b744d02` |
| 2026-12-08 | /en/ | en: the redirect stub's portfolio link read in Arabic on an English page | `58ad7d2` |
| 2026-12-08 | /accounting-tawazon/, /cafe-hikaya/, /en/, /new/ +27 | og: 30 client-site and utility pages had no share card, so a link pasted in WhatsApp showed a bare URL; each now carries og:image, og:title, og:description, og:url and twitter:card (207 tags) | `d3a858d` |
| 2026-12-08 | /barber-royal/, /cafe-hikaya/, /dental-smile/, /wedding-qasr/ +20 | og: the share images are 1200x630 JPEGs cropped from each site's own hero, because WhatsApp renders webp previews unreliably | `f899677` |
| 2026-12-08 | /codewithremoon/lessons/, /codewithremoon/lessons/2/, /codewithremoon/lessons/3/, /codewithremoon/lessons/4/, /youth-meeting/ | og: the four course lesson pages had a share image but no title, description or url, so a shared lesson link showed a bare address; youth-meeting had no og:url | `cceca34` |
| 2026-12-08 | /codewithremoon/lessons/, /codewithremoon/lessons/2/, /codewithremoon/lessons/3/, /codewithremoon/lessons/4/ | seo: the four course lesson pages had no meta description at all, so search results had nothing to show under the title; each now carries its own description naming the units it covers, and the share card uses the same text | `8f25d9c` |
| 2026-12-08 | كل الصفحات (١٤١ صفحة) | تحصين: frame-buster في أول الـbody بيخرج الصفحة من أي إطار، و`/fb.js` بديل للصفحات اللي الـCSP بيمنع فيها الـinline (cafe-hikaya/panel، rafeeq، tree)؛ وmeta author + copyright على كل صفحة؛ وrel=canonical مطلق (٤٣ صفحة مكانش عندها، و٤ كانوا نسبيين)؛ وشيل تكرار copyright في ٣ صفحات | `545d942` |
| 2026-12-08 | /.github/workflows/ship31.yml/ | security: the tree-assets workflow downloaded a script from a worker and ran it with contents:write, so whoever controlled that worker could push code to the site; the workflow is deleted | `9b8d6a1` |
| 2026-12-08 | /.github/treeharden.py/, /.github/workflows/tree-sync.yml/, /tree/ | security: the sync overwrote tree/index.html on every run and dropped its hardening, so a step now re-applies the frame-buster, author/copyright and canonical from a file in the repo | `1bdbbb8` |
| 2026-12-08 | قاعدة بيانات client-panels (portfolio_content) | security: any visitor with the publishable key could read updated_by and pull the owner's email; anon now has column-level select on key, value and updated_at only | قاعدة البيانات |
| 2026-12-08 | /status/ | الصفحة كانت بتقول «كل المواقع اللي شغالة» وفيها ١٢ سطر بس، بينما /sites/ بيعرض ٣٦ موقع شغال؛ اتضافت ٣٠ صفحة (٢٤ موقع عميل + ٦ ديمو) بأسماء عربية وإنجليزية منقولة من /sites/ نفسها، والجملة التعريفية بقت تقول اللي الصفحة بتغطيه فعلاً | `fa5e65f` |

| 2026-12-08 | ٢٥ صفحة عربي (الديموهات، awwal-fani، d-1d1a6a، الكورس، الأدلة، work، privacy، terms، reviews) | الزائر اللي بره مصر مكان بياخد نسخة إنجليزية ولا بيقدر يبدّل من ٢٥ صفحة عربي | اتضاف سكربت تبديل اللغة `/lang.js` للصفحات دي كلها، والنسخة v5 بتحط زرار English جوه الهيدر على الموبايل بدل ما يطفو فوق المحتوى | `c336f05` |
| 2026-12-08 | /guides/slow-site/، /guides/visible-on-google/، /codewithremoon/lessons/ (٤ دروس) | المقالين كانوا بيعرّفوا نسختهم الإنجليزية على `/en/guides/shop-site/` وهو مقال تاني خالص، والـ٤ دروس مكانش فيهم hreflang نهائي | المقالين بقى ليهم hreflang عربي + x-default ولينك الفوتر بقى يشاور على فهرس الأدلة الإنجليزي بدل المقال الغلط، والدروس الأربعة بقى ليهم hreflang عربي + x-default | `c336f05` |
| 2026-12-08 | sitemap.xml | ١٢ نسخة إنجليزية (١٠ ديمو + /en/awwal-fani/ + /en/d-1d1a6a/) كانت شغالة ٢٠٠ ومش موجودة في خريطة الموقع، فأي hreflang بيشاور عليها كان بيشاور على صفحة مش معلنة | خريطة الموقع بقت ٨٤ رابط بدل ٧٢ | `c336f05` |
| 2026-12-08 | /ra-k7f3q9/en/* (١٤ صفحة) | الـhreflang العربي كان بيشاور على `#/course/...` وهو رابط hash مش صفحة حقيقية، ومكانش في x-default | الـhreflang العربي بقى بيشاور على `/ra-k7f3q9/` نفسه، واتضاف x-default لكل الـ١٤ صفحة | `3d6203c` و`2f77689` |
| 2026-12-08 | /portfolio/، /en/portfolio/ | الخلفية البيضاء كانت تقيلة على سكرين شوتس المواقع الغامقة، وصاحب الموقع طلب خلفية مش بيضاء | خلفية تدرّج متوسط (أزرق صخري → موف → أخضر مزرق → بنفسجي) ب٤ درجات ناعمة، والكروت والصور فضلت زي ما هي، والنص على الخلفية بقى فاتح بتباين AA | `9c6a915` و`2c1b614` |
| 2026-12-08 | كل الصفحات اللي فيها زرار تبديل اللغة (الموبايل) | الزرار كان بيطفو فوق الصفحة ويغطي زرار واتساب في الديموهات، وصاحب الموقع طلب طريقة تانية على الموبايل | على الموبايل بقى بيظهر سطر صغير تحت الهيدر بشيب أبيض صغير «English»، وبقى بيظهر في الصفحات اللي مفيهاش هيدر كمان (awwal-fani وd-1d1a6a) | `1d40aeb` |
| 2026-12-08 | /en/demo-*/ (١٠)، /en/awwal-fani/، /en/d-1d1a6a/ | النسخ الإنجليزية دي كان ملهاش زرار تبديل لغة على الموبايل خالص، ولينك AR اللي فيها مدفون في منيو مخفي تحت ٧٢٠ بكسل | الـ١٢ صفحة بقى فيها `/lang.js`، وزائر مصر اللي بيدخل على رابط `/en/` صريح مبقى بيتحوّل للعربي غصب عنه (زي قاعدة `/ar/` بالظبط)، وبيلاقي زرار AR بدل ما يتنقل لوحده | `43a1eb5` |
| 2026-12-08 | /portfolio/، /en/portfolio/، /cv/، /en/cv/، /reviews/، /en/reviews/ | الصفحات الستة كان ناقصها وسم og ناقص: الأربعة الأولى مفيهم og:url والاتنين التانيين مفيهم og:type، فأي مشاركة على واتساب أو فيسبوك مكانتش بتعرف الرابط الرسمي ولا نوع الصفحة | اتضاف og:url للصفحات الأربعة وog:type=website لصفحتي الآراء، وبقى الـ٨٤ صفحة كلهم فيهم الخمس وسوم كاملين | `ddc5a04` |
| 2026-12-08 | /about/، /en/about/، /remoon-esam/، /en/remoon-esam/، /thanks/، /contact/، /en/contact/، /en/offer/، /sitemap/، /portfolio/print.html، ٤١ صفحة /term1/ | وكيل التدقيق لقى: لينكات Wuzzuf لحساب اتحذف، kafiil في sameAs، جملة إنجليزية غلط «Me Remoon Esam»، جملتين عربيتين فيهم غلطة («بيرتّب كلامك أو كروتك» و«تبعزق الصور»)، وسم `github.com/studywithremoon` في JSON-LD ٤١ صفحة، و«Starts at Price on WhatsApp»، و«املا الخمس خانات» | اتشالت لينكات Wuzzuf وkafiil، والجمل اتصلحت: «I am Remoon Esam»، «بيرتّب درسك أو ملفك»، «تبعت الصور»، «ريمون عصام (English)»، «Starting price on WhatsApp»، «املا الخانات»، وشيل github من sameAs في الـ٤١ صفحة | `f4e6c77` |
| 2026-12-08 | /terms/، /en/terms/، /term1/، /changelog/، /en/changelog/، /en/about/، /remoon-esam/، /en/remoon-esam/ | «جيت هاب أو كلاودفلير» في صفحة الشروط، و/term1/ كان noindex، وخلية «16 موقع جاهز» في شريط الأرقام، ومفيش أقسام ل٧ و٨ ديسمبر في سجل التغييرات، وkafiil.com لسه في sameAs على ٣ صفحات | اتكتب «منصة الاستضافة»، و/term1/ بقى index,follow، والخلية اتشالت، وأقسام ٧ و٨ ديسمبر اتضافت بالعربي والإنجليزي، وkafiil اتشال من sameAs | `ccbb386` |
| 2026-12-08 | /codewithremoon/lessons/ و/2/ و/3/ و/4/ | صفحة الدروس كان فيها وسم meta description مرتين (واحد بعلامات تنصيص مزدوجة وواحد مفردة) | اتشال الوسم المكرر وسيبنا الأول، فبقى وسم واحد في كل صفحة | `c2bde12` |
| 2026-12-09 | `/barber-royal/` | فورم حجز جوه الصفحة: الاسم والموبايل والخدمة (قايمة الـ٦ خدمات من الصفحة) واليوم والميعاد وملاحظة اختيارية، مع تحقق (موبايل مصري ١١ رقم، اليوم مش في الماضي)؛ عند الإرسال بيتبني نص الحجز ويظهر في كارت جوه الصفحة وبيتفتح واتساب بالرسالة. كله في المتصفح، مفيش سيرفر ولا دفع ولا أي لمس لعدادات | `1e40766` |
| 2026-12-09 | `/barber-royal/` | قايمة الخدمات بقت الأقسام الحقيقية الأربعة وخدماتها زي ما هي مكتوبة (الحلاقة والستايل، العناية بالبشرة SKIN CARE، السبا والاسترخاء، العناية الشخصية) بدل ٦ خدمات بأسعار، والفورم بيختار منها بأوبت جروب لكل قسم. صفر عناوين وصفر أرقام جديدة | `acf5087` |
عدد بنود الإضافات: **175**

