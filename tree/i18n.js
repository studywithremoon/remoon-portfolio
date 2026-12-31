/* © 2026 Remoon Esam — Egypt. All rights reserved. Unauthorized copying, reuse or redistribution is prohibited. */
/* لغة الموقع: عربي (فصحى بسيطة) لمصر والدول العربية، إنجليزي لباقي الدول. الكشف من /api/country (cf-ipcountry) + تبديل يدوي محفوظ */
(function(){
var D={
"دخول بكود الشجرة": "Sign in with a tree code",
"كود الشجرة وكلمة السر اللي عملتهم معاها": "The tree code and password you set up with it",
"الدخول برقم التليفون": "Sign in with your phone number",
"كود الشجرة والرقم اللي عملت بيه الشجرة": "The tree code and the number you created the tree with",
"رجّع شجرتي بالرقم وكلمة السر": "Recover my tree with the number and password",
"كود الاسترجاع (12 حرف)": "Recovery code (12 characters)",
"ادخل بكود الاسترجاع": "Sign in with the recovery code",
"رقم التليفون اللي عملت بيه الشجرة": "The phone number you created the tree with",
"ابعت طلب الاسترجاع": "Send the recovery request",
"لازم تكون داخل بحسابك الأول": "You need to be signed in first",
"ادخل بالرقم وكلمة السر، وبعدين ارجع هنا تغيّرها.": "Sign in with your number and password, then come back here to change it.",
"ابعتلنا على واتساب ونجهزلك كود": "Message us on WhatsApp and we will prepare a code for you",
"اكتب كود الشجرة والرقم المسجّل عليها، واضغط الزرار — يفتح واتساب برسالة جاهزة. يرد عليك بكود تدخل بيه من «ادخل بكود الاسترجاع».": "Write the tree code and the registered number, then tap the button — WhatsApp opens with a ready message. You get a code back that you use from “Sign in with the recovery code”.",
"رقمك": "Your number",
"ابعت على واتساب": "Send on WhatsApp",
"كود QR للشجرة": "The tree QR code",
"تخطَّ إلى المحتوى": "Skip to content",
"كود QR": "QR code",
"الشبكة بطيئة": "Your connection is slow",
"فيه كلام غير مناسب": "Some words aren't allowed",
"اتحذفت": "Deleted",
"سياسة الخصوصية": "Privacy policy",
"شروط الاستخدام": "Terms of use",
"امسحه بكاميرا أي موبايل وهيفتح الشجرة": "Scan it with any phone camera and the tree opens",
"احفظ الكود كصورة": "Save the code as an image",
"شجراتك المخفية": "Your hidden trees",
"مفيش شجرات مخفية": "No hidden trees",
"مفيش شجرات مخفية.": "No hidden trees.",
"افتح شجرتك": "Open your tree",
"تعذّر تحميل سؤال التأكيد — اضغط هنا للتحديث": "Could not load the check question — tap here to refresh",
"سؤال التأكيد مش محمّل — اضغط على السؤال لتحديثه وجرّب تاني": "The check question did not load — tap it to refresh and try again",
"اكتب إجابة التأكيد": "Enter the check answer",
"إجابة التأكيد مش صح — جرّب تاني": "Wrong check answer — try again",
"رقم التليفون مش صح": "That phone number is not valid",
"سؤال التأكيد اتجدد — اكتب الإجابة الجديدة وجرّب تاني": "The check question was refreshed — enter the new answer and try again",
"ادخل شجرتك": "Open your tree",
"دخول برقم تاني": "Sign in with another number",
"رابط واحد تشاركه مع أصدقائك عشان يهدوك": "One link you share with friends so they can send you gifts",
"الدخول بكود الشجرة": "Sign in with a tree code",
"استرجاع شجرتي": "Recover my tree",
"غيّر كلمة السر": "Change password",
"محتاج مساعدة؟": "Need help?",
"إخفاء المساعدة": "Hide help",
"أفكار رسايل": "Message ideas",
"إزاي تعمل شجرة": "How it works",
"أسئلة شائعة": "FAQ",
"تصميم وتطوير:": "Designed by",
"عايز تحفظ شجرتك برقم؟ (اختياري)": "Save your tree with a phone number? (optional)",
"مش عايز رقم دلوقتي": "No number for now",
"ضيف رقمك عشان ترجع من أي جهاز": "Add your number to get back from any device",
"شارك شجرتك على واتساب": "Share your tree on WhatsApp",
"طرق مشاركة تانية": "Other ways to share",
"ابعت اللينك لـ٣ أصحاب — أول هدية بتخلي الشجرة تبان حلوة": "Send the link to 3 friends — the first gift makes the tree look alive",
"هديتك وصلت ❤": "Your gift arrived ❤",
"عجبتك الفكرة؟ اعمل شجرتك في دقيقة وابعت اللينك لأصحابك.": "Like it? Make your own tree in a minute and send the link to your friends.",
"اعمل شجرتك": "Make your tree",
"لسه مفيش هدايا — ابعت لينك شجرتك لأصحابك": "No gifts yet — send your tree link to your friends",
"لسه مفيش هدايا — كن أول واحد يعلّق زينة": "No gifts yet — be the first to hang an ornament",
"كل اللي بيحبوك يعلّقوا زينة ويكتبوا رسالة على شجرة واحدة": "Everyone who loves you hangs an ornament and leaves a message on one tree",
"التحقق الأمني انتهى — جرّب تاني بعد لحظة": "The security check expired — try again in a moment",
"سؤال التأكيد اتجدد — اكتب الإجابة الجديدة وجرّب تاني": "The check question was refreshed — enter the new answer and try again",
"فعّل الإشعارات": "Enable notifications",
"الإشعارات اتفعّلت": "Notifications are on",
"بنجهّز…": "Enabling…",
"تمام": "Done",
"وصلتك هدية جديدة": "New gift on your tree",
"ثبّت الشجرة على موبايلك": "Install the tree on your phone",
"ثبّت": "Install",
"لسه مفيش رسالة — كلمة صغيرة بتفرق": "No message yet — a few words make a difference",
"اكتب": "Write",
"صورة الرسايل": "Messages image",
"لينك الدخول الخاص": "Private login link",
"خروج من الحساب": "Sign out",
"انسخ اللينك": "Copy link",
"اتنسخ": "Copied",
"إضافة رقمك (اختياري)": "Add your number (optional)",
"صورة ستوري للإنستجرام": "Instagram story image",
"احفظ صورة الستوري": "Save the story image",
"شارك الصورة": "Share the image",
"تسجيل الدخول بحساب جوجل اختياري لحفظ شجرتك.": "Signing in with Google is optional, to save your tree",
"حوّل المبلغ، وبعدها زرار واحد بس": "Transfer the amount, then one button",
"لو معاك رقم العملية اكتبه — بيسرّع المراجعة. الزينة مش بتتفعّل تلقائيًا، بنراجع التحويل الأول.": "Add the transaction number if you have it — it speeds up the review. Ornaments are not activated automatically; we check the transfer first.",
"أرسلت التحويل — فعّلوا الزينة": "I sent the transfer — activate the ornament",
"رقم عملية إنستا باي (اختياري)": "InstaPay transaction number (optional)",
"رقم العملية مش مكتمل — كمّله أو سيبه فاضي": "The transaction number looks incomplete — finish it or leave it empty",
"اكتب رقم موبايل صحيح (8 أرقام على الأقل)": "Enter a valid phone number (at least 8 digits)",
"تم النسخ": "Copied",
"انسخ الرقم": "Copy the number",
"وصل طلبك للمراجعة. هنأكد التحويل ونفعّل الزينة، وهنبعتلك على واتساب.": "Your request is in for review. We confirm the transfer, activate the ornament and message you on WhatsApp.",
"طلبات كتير في وقت قصير، جرّب بعد شوية": "Too many requests in a short time, try again shortly",
"مقدرناش نسجّل الطلب — بنفتح واتساب عشان تبعتهولنا": "We could not log the request — opening WhatsApp so you can send it to us",
"تم إرسال الطلب": "Request sent",
"ياقوت بنفسجي": "Purple sapphire",
"كرة ذهبية منقوشة": "Engraved gold ball",
"كرة ثلجية": "Snow globe",
"بيت الثلج": "Snow house",
"رنة": "Reindeer",
"جورب بابا نويل": "Stocking",
"كرة فضية": "Silver ball",
"كلاسيكي": "Classic",

"رقمك اختياري، ولن يظهر لأي زائر. يراه صاحب الشجرة فقط.": "Your number is optional. Only the tree owner sees it, never visitors.",
"استكشف الأشجار": "Explore trees",
"أشجار فتح أصحابها بابها للزوار. اضغط على أي شجرة تشوف صاحبها وتسيب له رسالة.": "Trees their owners opened to visitors. Open any tree to see its owner and leave a message.",
"مفيش أشجار عامة لحد الآن. لو عندك شجرة وتفتحها للزوار، فعّل خيار «الاستكشاف» من صفحة شجرتك.": "No public trees yet. If you have a tree, turn on Explore from its page.",
"افتح الشجرة": "Open tree",
"صندوق الرسايل": "Messages inbox",
"الاستكشاف (ظهور الشجرة)": "Explore (tree visibility)",
"الأسعار قيد التحديد": "Pricing being set",
"السعر قيد التحديد": "Price being set",
"بنحدد سعر الزينة المدفوعة في مصر قبل ما نعرضه": "We are setting the paid ornament prices for Egypt before showing them",
"الزينة المدفوعة موجودة، لكن سعرها في مصر لسه بيتحدد، ومش هنعرض سعر لحد ما يتأكد.": "Paid ornaments are here, but their price in Egypt is still being set. We will not show a price until it is confirmed.",
"الزينة": "Ornament",
"دخول برقم التليفون": "Sign in with your phone number",
"رقمك وكلمة السر اللي عملتهم مع شجرتك": "The number and password you set with your tree",
"رقم التليفون": "Phone number",
"كلمة السر": "Password",
"8 حروف أو أكتر": "8 characters or more",
"دخول": "Sign in",
"نسيت كلمة السر": "Forgot password",
"رجوع": "Back",
"اكتب الرقم وكلمة السر": "Enter your number and password",
"لحظات...": "One moment...",
"الرقم أو كلمة السر غلط": "Wrong number or password",
"محاولات كتير — جرّب تاني بعد ربع ساعة": "Too many attempts, try again in 15 minutes",
"محاولات كتير — جرّب بعد ساعة": "Too many attempts, try again in an hour",
"تم الدخول": "Signed in",
"دخلت بنجاح، لكن مفيش شجرة مربوطة بالرقم ده. لو عندك شجرة، اربط رقمك من صفحتها.": "You are signed in, but no tree is linked to this number. If you have a tree, link your number from its page.",
"إعادة تعيين كلمة السر": "Reset your password",
"مفيش استرجاع تلقائي — الطلب بيتراجع يدويًا": "No automatic reset, requests are reviewed by hand",
"اكتب رقمك وابعت الطلب. هنراجع الطلب ونتواصل معاك على واتساب. مفيش رسالة SMS ولا استرجاع تلقائي.": "Enter your number and send the request. We will review it and contact you on WhatsApp. No SMS and no automatic reset.",
"ابعت الطلب": "Send request",
"اكتب رقمك": "Enter your number",
"وصلنا طلبك": "We got your request",
"سجّلنا الطلب وهنراجعه ونتواصل معاك على واتساب. لو مستعجل، ابعتلنا كود شجرتك على واتساب.": "We recorded the request, we will review it and contact you on WhatsApp. If it is urgent, send us your tree code on WhatsApp.",
"افتح واتساب": "Open WhatsApp",
"تمام": "Done",
"اربط رقمك بالشجرة": "Link your phone to the tree",
"اختياري — تدخل شجرتك من أي جهاز": "Optional: open your tree from any device",
"اكتب رقمك وكلمة سر من عندك. بعد كده تدخل شجرتك من أي جهاز بالرقم والكلمة، من غير ما تدور على المفتاح. شجرتك وبياناتها مش هتتغير.": "Enter your number and a password of your own. After that you can open your tree from any device with them, without hunting for the key. Your tree and its data stay as they are.",
"اربط الرقم": "Link the number",
"الرقم ده عليه كلمة سر تانية — اكتب كلمة السر الصح": "This number already has a different password, enter the right one",
"رقم التليفون مش صح": "That phone number is not valid",
"تم الربط": "Linked",
"رقمك اتخزن مع الشجرة. تدخل شجرتك من أي جهاز بالرقم وكلمة السر.": "Your number is saved with the tree. Open your tree from any device with the number and password.",
"عندك شجرة؟ ادخل برقمك": "Already have a tree? Sign in with your number",
"اربط رقم تليفونك": "Link your phone number",
"كلمة السر 8 حروف أو أكتر": "Password must be 8 characters or more",
"اكتب رقم تليفونك": "Enter your phone number",
"الرقم ده عليه حساب بالفعل": "This number already has an account",
"ادخل برقمك": "sign in with your number",
"الرقم بيتحفظ مع شجرتك ويدخلك عليها من أي جهاز. مش بنبعت SMS، ومش بيظهر لأي حد غير إدارة الموقع.": "The number is saved with your tree and opens it from any device. No SMS is sent, and it is visible only to the site administration.",
"شجرتك مسجّلة برقم تليفونك — تدخلها من أي جهاز بالرقم وكلمة السر. لو نسيتهم، من صفحة الدخول ابعت طلب إعادة تعيين.": "Your tree is registered with your phone number. Open it from any device with the number and password. If you forget them, send a reset request from the sign-in page.",
"لو مش قادر تدخل شجرتك، ابعت كود الشجرة على": "If you cannot open your tree, send the tree code on",
"واتساب": "WhatsApp",
"وهنساعدك": "and we will help you",
"شجرة الأمنيات": "Wishing Tree", "موقع شجرة هدايا: يكتب أصدقاؤك رسائل ويُهدون زينة على شجرة واحدة، وتصل الرسائل إلى صاحب الشجرة فقط.": "A gift tree site: your friends write messages and hang ornaments on one tree. Only the tree owner gets the messages.", "شجرة الأمنيات — اعمل شجرتك وشاركها": "Wishing Tree: create your tree and share it", "موقع شجرة هدايا: يكتب أصدقاؤك رسائل ويُهدون زينة على شجرة واحدة، وتصل الرسائل إلى صاحب الشجرة فقط. تُفتح الهدايا في 1 يناير 2027. تسجيل الدخول بحساب جوجل اختياري لحفظ شجرتك.": "A gift tree site: your friends write messages and hang ornaments on one tree. Only the tree owner gets the messages. Gifts open on January 1, 2027. Signing in with Google is optional, to save your tree.", "سياسة الخصوصية والشروط": "Privacy Policy and Terms", "موسيقى": "Music", "إيقاف الموسيقى": "Turn music off", "تشغيل الموسيقى": "Turn music on", "شجرتي": "My tree", "شجرة الأمنيات مزينة بزينة ذهبية": "Wishing tree decorated with golden ornaments", "الرابط غير مكتمل": "The link is incomplete", "إذا لم يتضمن الرابط الذي فتحته رمز الشجرة، فاكتب الرمز هنا لتُفتح مباشرة.": "If the link you opened has no tree code, type the code here and it opens right away.", "رمز الشجرة": "Tree code", "افتح الشجرة": "Open the tree", "تُفتح الهدايا في 1 يناير 2027": "Gifts open on January 1, 2027", "كيف تعمل؟": "How does it work?", "اعمل شجرتك باسمك وبعنوان تحبه، دون الحاجة إلى حساب.": "Create your tree with your name and a title you like. No account needed.", "أرسل الرابط إلى أصدقائك ليتركوا لك هدايا ورسائل.": "Send the link to your friends so they can leave you gifts and messages.", "تُفتح الرسائل في 1 يناير 2027 لصاحب الشجرة فقط، ويراها جميعًا دفعة واحدة.": "Messages open on January 1, 2027 for the tree owner only, who sees them all at once.", "الخصوصية": "Privacy", "شروط الاستخدام": "Terms of use", "مسح المحتوى": "Content removal", "عدد زيارات الموقع": "Site visits", "إغلاق": "Close", "كرة": "Ball", "نجمة": "Star", "جرس": "Bell", "ندفة": "Snowflake", "هدية": "Gift", "شمعة": "Candle", "قلب": "Heart", "كاندي": "Candy cane", "بابا نويل": "Santa", "ميدالية": "Medal", "ملاك": "Angel", "جوهرة": "Gem", "شجرة مرصعة": "Jeweled tree", "ندفة كريستال": "Crystal snowflake", "لؤلؤ ذهبي": "Golden pearl", "كريستال": "Crystal", "ذهبي": "Gold", "مرصع بالجواهر": "Jeweled", "ملكي": "Royal", "لؤلؤ وردي": "Pink pearl", "كرة ذهبية": "Gold ball", "جمشت": "Amethyst", "ياقوت أحمر": "Red ruby", "زمرد": "Emerald", "ياقوت أزرق": "Blue sapphire", "هل تريد نقل شجرتك القديمة إلى الرابط الجديد على هذا الجهاز؟": "Move your old tree to the new link on this device?", "زينة الشجرة": "Tree ornament", "هدايا": "Gifts", "شجرة": "Tree", "هدية على الشجرة": "Gift on the tree", "لا توجد هدايا بعد، كن أول من يهدي": "No gifts yet. Be the first.", "شارك شجرتك": "Share your tree", "الهدايا (": "Gifts (", "تعديل": "Edit", "صورة": "Image", "صورة الشجرة": "Tree image", "اترك هدية على شجرتك": "Leave a gift on the tree", "الرسائل: …": "Messages: …", "الرسائل:": "Messages:", "مفتوحة": "Open", "مقفولة": "Locked", "تعذّر التحقق من ملكية الشجرة على هذا الجهاز": "Couldn't verify tree ownership on this device", "هل أنت متأكد؟ اضغط مرة أخرى — ستظهر الرسائل لك وحدك": "Sure? Tap again. The messages will be visible only to you", "غير مسموح": "Not allowed", "حدثت مشكلة، حاول مرة أخرى": "Something went wrong, try again","الزينة دي محتاجة تفعيل قبل الإرسال": "This ornament needs activating before you send","الرسالة أطول من الحد المسموح": "The message is longer than allowed","اكتب رسالة أو سجّل رسالة صوتية": "Write a message or record a voice message","تعذّر إرسال الهدية، أعد تحميل الصفحة وحاول مرة أخرى": "Couldn't send the gift. Reload the page and try again", "تم الربط": "Linked", "أصبحت شجرتك مرتبطة بحسابك": "Your tree is now linked to your account", "يمكنك الآن دخول شجرتك من أي جهاز بتسجيل الدخول بجوجل، دون البحث عن المفتاح. ويبقى المفتاح الذي معك يعمل كما هو.": "You can now open your tree from any device by signing in with Google, without looking for the key. The key you have keeps working as before.", "هذه الشجرة مرتبطة بحساب آخر": "This tree is linked to another account", "تعذّر الربط": "Couldn't link it", "هذه الشجرة مرتبطة بحساب جوجل آخر. إن كانت شجرتك، راسلنا من صفحة المسح وسنتحقق منك.": "This tree is linked to a different Google account. If it is yours, message us from the removal page and we will verify you.", "المفتاح غير مطابق": "The key does not match", "لم يتم الربط": "Linking did not complete", "المفتاح الموجود على هذا الجهاز ليس لهذه الشجرة، لذلك لم يتغير شيء.": "The key on this device is not for this tree, so nothing changed.", "لم يكتمل الدخول": "Sign-in did not complete", "حاول مرة أخرى": "Try again", "لم يكتمل تسجيل الدخول بجوجل، لذلك لم يتغير شيء.": "Google sign-in did not complete, so nothing changed.", "محاولات كثيرة": "Too many attempts", "انتظر قليلًا": "Wait a bit", "حاولت الربط عدة مرات في وقت قصير. انتظر ساعة ثم حاول مرة أخرى.": "You tried linking several times in a short time. Wait an hour and try again.", "حدثت مشكلة": "Something went wrong", "حاول مرة أخرى بعد قليل.": "Try again in a little while.", "حسنًا": "OK", "مرتبطة بحساب:": "Linked to account:", "اربط الشجرة بحساب جوجل": "Link the tree to a Google account", "اربط الشجرة بحسابك": "Link the tree to your account", "خطوة اختيارية ومفيدة": "Optional, but worth it", "إذا ربطت الشجرة بحساب جوجل، يمكنك دخولها من أي جهاز دون البحث عن المفتاح، وتصلك تنبيهات على بريدك عندما يترك أحدهم هدية.": "If you link the tree to a Google account, you can open it from any device without looking for the key, and you get email alerts when someone leaves a gift.", "ستبقى شجرتك تعمل كما هي، ويبقى المفتاح الذي معك صالحًا.": "Your tree keeps working as it is, and your key stays valid.", "سجّل الدخول بجوجل واربط": "Sign in with Google and link", "رجوع": "Back", "شجرتك مرتبطة بحساب": "Your tree is linked to an account", "الحساب:": "Account:", "إذا فصلت الربط، ستبقى الشجرة تعمل بالمفتاح الذي معك، لكن لن تستطيع دخولها من جهاز آخر إلا بالمفتاح.": "If you unlink, the tree keeps working with the key you have, but you can only open it from another device with the key.", "الملخص اليومي: …": "Daily summary: …", "الملخص اليومي:": "Daily summary:", "افصل الربط": "Unlink", "انقل الملكية إلى شخص آخر": "Transfer ownership to someone else", "مفعّل": "On", "متوقف": "Off", "هل أنت متأكد؟ اضغط مرة أخرى": "Sure? Tap again", "تعذّر فصل الربط": "Couldn't unlink", "اربط الشجرة بحساب جوجل أولًا": "Link the tree to a Google account first", "انقل ملكية الشجرة": "Transfer tree ownership", "بتسليم الشجرة إلى شخص آخر": "By handing the tree to someone else", "اكتب بريد الشخص الذي سيصبح صاحب الشجرة. سيُزال الربط القديم، ويستطيع الشخص الجديد ربطها بحسابه بعد ذلك.": "Enter the email of the person who will own the tree. The old link will be removed, and the new person can link it to their account afterwards.", "انقل الملكية": "Transfer ownership", "اكتب البريد الإلكتروني أولًا": "Enter the email first", "البريد الإلكتروني غير صحيح": "The email is not valid", "هذا هو البريد المرتبط بالفعل": "This is the email already linked", "تعذّر نقل الملكية، حاول مرة أخرى": "Couldn't transfer ownership, try again", "اترك هدية": "Leave a gift", "اعمل شجرتك": "Create your tree", "جارٍ تجهيز الشجرة…": "Preparing the tree…", "تعذّر تحميل الشجرة": "Couldn't load the tree", "الخدمة لا تستجيب الآن": "The service isn't responding right now", "لا يوجد اتصال بالإنترنت": "No internet connection", "، حاول مرة أخرى بعد لحظات": ", try again in a moment", "هذه الشجرة غير موجودة": "This tree doesn't exist", "تأكد من الرابط": "Check the link", "هذا الملف ليس صورة مناسبة، اختر صورة أخرى": "This file isn't a suitable image, choose another", "بلغت الشجرة الحد الأقصى من الصور": "The tree has reached its image limit", "الصورة كبيرة، اختر صورة أخرى": "The image is too large, choose another", "التسجيل طويل، سجّل مرة أخرى بشكل أقصر": "The recording is too long, record a shorter one", "يحتوي النص على كلام غير مناسب، عدّله وحاول مرة أخرى": "The text contains inappropriate words, edit it and try again", "انتظر قليلًا ثم حاول مرة أخرى": "Wait a bit and try again", "بلغت الشجرة الحد الأقصى من الهدايا": "The tree has reached its gift limit", "خروج (": "Sign out (", "حسابك": "Your account", "سجّل الدخول بحساب جوجل": "Sign in with Google", "اعمل شجرتك دون حساب": "Create your tree without an account", "إذا كانت لديك شجرة، فدخولك بجوجل يفتحها مباشرة": "If you already have a tree, signing in with Google opens it right away", "باختصار ودون إطالة": "The short version", "ما الذي نحفظه؟": "What do we store?", "اسم الشجرة، والاسم الذي تكتبه، والإيموجي، والهدايا التي يتركها أصدقاؤك (اسم المُهدي": "The tree name, the name you enter, the emoji, and the gifts your friends leave (the sender's name,", "ونص الرسالة أو تسجيل صوتي).": "and the message text or a voice recording).", "لمن تظهر الرسائل؟": "Who sees the messages?", "جميع الهدايا مقفولة حتى 1 يناير 2027 الساعة 12 ليلًا بتوقيت جهازك، وهذا القفل على الخادم وليس في المتصفح. بعد ذلك": "All gifts are locked until January 1, 2027 at 12 AM your local time, and this lock is on the server, not in the browser. After that,", "صاحب الشجرة وحده": "only the tree owner", "هو من يرى نص الرسائل والتسجيلات الصوتية، بالرمز الذي معه. لا يرى الزوار أي رسالة، ولا تظهر أي رسالة في أي صفحة عامة.": "sees the message text and voice recordings, using the code they hold. Visitors don't see any message, and no message appears on any public page.", "لا حسابات ولا إعلانات:": "No accounts, no ads:", "يترك أصدقاؤك الهدايا دون تسجيل، ولا توجد إعلانات ولا نبيع البيانات لأي طرف ثالث.": "Your friends leave gifts without signing up, with no ads and no data sold to any third party.", "مسح المحتوى:": "Content removal:", "يمكنك طلب مسح شجرتك أو أي هدية في أي وقت، والخطوات في": "You can ask to remove your tree or any gift at any time. The steps are on the", "صفحة المسح": "removal page", "الاستخدام والمحتوى المسموح به في": "Use and allowed content are in the", "الموقع مجاني والشروط بسيطة": "The site is free and the terms are simple", "مجاني:": "Free:", "محتواك مسؤوليتك:": "Your content is your responsibility:", "أي اسم أو رسالة أو تسجيل صوتي تكتبه هو مسؤوليتك، ويجب أن يكون من حقك نشره. لا تكتب أمورًا سرية أو بيانات شخص آخر.": "Any name, message or voice recording you submit is your responsibility, and you must have the right to share it. Don't write secrets or anyone else's personal data.", "محظور:": "Not allowed:", "الشتم والتنمر والتهديد والمحتوى المسيء أو المخالف للقانون وانتحال شخصية أحد. نزيل أي محتوى من هذا النوع عند الإبلاغ عنه.": "Insults, bullying, threats, abusive or illegal content, and impersonation. We remove such content when it is reported.", "من يرى الرسائل:": "Who sees the messages:", "الهدايا مقفولة حتى 1 يناير 2027 الساعة 12 ليلًا بتوقيت جهازك. بعد ذلك صاحب الشجرة وحده يرى نص الرسائل والأسماء والصور والتسجيلات الصوتية، بالرمز الذي معه. الزائر يرى الزينة فقط، ولا يرى أي رسالة ولا اسم مُهدٍ — ولا تظهر أي رسالة في أي صفحة عامة.": "Gifts are locked until January 1, 2027 at 12 AM your local time. After that only the tree owner sees the message text, names, photos and voice notes, using the key they hold. Visitors see the ornaments only: no message and no giver name, and no message appears on any public page.", "المسح:": "Removal:", "يمكنك طلب مسح شجرتك أو أي هدية في أي وقت من": "You can ask to remove your tree or any gift at any time from", "الحقوق:": "Rights:", "حقوق التصميم والزينة والكود محفوظة لـ": "Design, ornaments and code rights belong to", "، ولا يجوز نسخها أو إعادة نشرها دون إذن.": ", and they may not be copied or republished without permission.", "الاسترجاع:": "Refunds:", "إذا لم تصل الزينة أو حدث خطأ في التحويل، نردّ المبلغ كاملًا خلال 48 ساعة.": "If the ornament doesn't arrive or the transfer goes wrong, we refund the full amount within 48 hours.", "يُقدَّم الموقع كما هو:": "The site is provided as is:", "نحاول أن يعمل دون توقف، وإذا حدث توقف فنصلحه في أسرع وقت. قد تتغير هذه الشروط، واستمرارك في الاستخدام يعني موافقتك. تفاصيل البيانات في": "We aim to keep it running without interruption and fix any outage quickly. These terms may change, and continuing to use the site means you agree. Data details are in the", "أريد المسح من شجرة الأمنيات": "I want to remove something from Wishing Tree", "شجرة رقم": "Tree number", "مسح شجرتك أو هدية": "Remove your tree or a gift", "طلب المسح مجاني ويُنفَّذ يدويًا": "Removal is free and done manually", "اضغط الزر أدناه ليفتح واتساب برسالة جاهزة.": "Tap the button below to open WhatsApp with a ready message.", "اكتب رابط شجرتك. وإذا أردت مسح هدية فقط، فاكتب اسم من تركها.": "Write your tree link. To remove only a gift, write the name of who left it.", "نمسحها ونردّ عليك فور المسح. والمسح نهائي ولا يمكن التراجع عنه.": "We remove it and reply as soon as it is done. Removal is permanent and cannot be undone.", "لا نمسح إلا إذا جاء الطلب من صاحب الشجرة أو من ترك الهدية.": "We only remove if the request comes from the tree owner or the person who left the gift.", "أرسل طلب المسح عبر واتساب": "Send the removal request on WhatsApp", "شجرتك الخاصة": "Your own tree", "أنشئها وشاركها ودع أصدقاءك يتركون لك هدايا": "Create it, share it, and let your friends leave you gifts", "اسمك": "Your name", "رقم تليفونك (اختياري)": "Your phone number (optional)", "الرقم بيشوفه صاحب الشجرة بس.": "Only the tree owner sees this number.", "اكتب اسمك أو رقم تليفونك": "Enter your name or your phone number", "رقم التليفون مش صحيح": "That phone number is not valid",  "مثلاً: سارة": "e.g. Sara", "اسم الشجرة": "Tree name", "مثلًا: شجرة العائلة": "e.g. The family tree", "إيموجي": "Emoji", "تعديل شجرتك": "Edit your tree", "رابط واحد تشاركه ليترك لك أصدقاؤك هدايا": "One link to share so your friends can leave you gifts", "حفظ": "Save", "اعمل شجرتي": "Create my tree", "اكتب اسمك": "Enter your name", "لحظات...": "One moment...", "اترك لي هدية على شجرتي:": "Leave me a gift on my tree:", "شجرتك جاهزة": "Your tree is ready", "شاركها مع أصدقائك ليتركوا لك هدايا": "Share it with your friends so they can leave you gifts", "امسح الرمز بالهاتف لتُفتح شجرتك مباشرة": "Scan the code with your phone to open your tree right away", "شارك عبر واتساب": "Share on WhatsApp", "مشاركة من الهاتف": "Share from your phone", "انسخ الرابط": "Copy link", "حمّل صورة الرمز": "Download the code image", "تم نسخ الرابط": "Link copied", "مُهدٍ": "From", "مجهول": "Anonymous", "رسالة صوتية مقفولة": "Locked voice message", "رسالة صوتية": "Voice message", "رسالة مقفولة حتى رأس السنة": "Message locked until New Year", "تركها على الشجرة": "Left it on the tree", "رسالة خاصة — تصل إلى صاحب الشجرة فقط": "Private message, delivered to the tree owner only", "لا توجد هدايا بعد": "No gifts yet", "الرسائل مقفولة": "Messages are locked", "تُفتح الهدايا في 1 يناير 2027 الساعة 12 ليلًا بتوقيت جهازك": "Gifts open on January 1, 2027 at 12 AM your local time", "الهدايا": "Gifts", "عرض الصورة": "View image", "جارٍ تحميل الصورة…": "Loading the image…", "صورة من هدية": "Image from a gift", "تعذّر عرض الصورة، حاول مرة أخرى": "Couldn't display the image, try again", "مفعّلة": "Unlocked", "على شجرة": "On the tree of", "اختر زينة": "Choose an ornament", "اختر الزينة التي تعبّر عنك": "Pick the ornament that fits you", "اكتب هديتك": "Write your gift", "الزينة المختارة": "Selected ornament", "غيّر الزينة": "Change ornament", "رسالة نصية": "Text message", "اكتب رسالتك...": "Write your message...", "المتبقي": "Remaining", "حرف": "characters", "اختر صورة من هاتفك": "Choose an image from your phone", "تعليق على الصورة (اختياري)": "Image caption (optional)", "تصل الصورة إلى صاحب الشجرة فقط، وتُفتح مع الرسائل.": "The image goes to the tree owner only and opens with the messages.", "تسجيل": "Record", "اضغط على الميكروفون وابدأ الحديث (دقيقة كحد أقصى)": "Tap the microphone and start talking (one minute max)", "إرسال الهدية": "Send the gift", "هذا الملف ليس صورة، اختر صورة أخرى": "This file isn't an image, choose another", "جارٍ تجهيز الصورة…": "Preparing the image…", "غيّر الصورة": "Change image", "الصورة المختارة": "Selected image", "تعذّر فتح هذه الصورة، جرّب صورة أخرى": "Couldn't open this image, try another", "تمام، استمع إلى التسجيل قبل إرساله": "Done, listen to the recording before you send it", "جارٍ التسجيل... اضغط مرة أخرى للإيقاف": "Recording... tap again to stop", "تعذّر استخدام الميكروفون. اسمح بالوصول إلى الميكروفون أو أرسل رسالة نصية": "Couldn't use the microphone. Allow microphone access or send a text message", "اكتب رسالة": "Write a message", "الرسالة أطول من 500 حرف": "The message is longer than 500 characters", "اختر صورة أولًا": "Choose an image first", "انتظر لحظة حتى ينتهي التسجيل ثم أرسل": "Wait a second until the recording finishes, then send", "سجّل رسالة صوتية أولًا": "Record a voice message first", "جارٍ الإرسال...": "Sending...", "جارٍ إرسال هديتك": "Sending your gift", "جارٍ تعليق الهدية…": "Hanging your gift…", "الشبكة بطيئة، حاول مرة أخرى": "Slow network, try again", "إعادة المحاولة": "Try again", "الشبكة بطيئة، بنحاول تاني…": "Slow network, retrying…", "وصلت هديتك": "Your gift was delivered", "عُلّقت الهدية على الشجرة": "The gift was hung on the tree", "حان دورك! اعمل شجرتك ودع أصدقاءك يتركون لك هدايا أيضًا.": "Your turn! Create your tree and let your friends leave you gifts too.", "شاهد الشجرة": "See the tree", "شارك الفرحة": "Share the joy", "افتح الصندوق": "Open the box", "أريد تفعيل زينة": "I want to activate the ornament", "رمز الشجرة:": "Tree code:", "أرسلت لك لقطة شاشة التحويل": "I'm sending you the transfer screenshot", "زينة": "Ornament", "ادفع": "Pay", "من الزر أدناه (": "using the button below (", "أرسل إلينا إثبات الدفع عبر واتساب (الرسالة جاهزة وفيها رمز شجرتك)": "Send us proof of payment on WhatsApp (the message is ready with your tree code)", "راسلنا عبر واتساب (الرسالة جاهزة وفيها رمز شجرتك)": "Message us on WhatsApp (the message is ready with your tree code)", "نتفق معك على طريقة الدفع بالدولار": "We'll arrange payment in dollars with you", "حوّل": "Transfer", "إلى هذا الرقم": "to this number", "أرسل لقطة شاشة التحويل عبر واتساب (الرسالة جاهزة وفيها رمز شجرتك)": "Send the transfer screenshot on WhatsApp (the message is ready with your tree code)", "نفعّل الزينة لهدية واحدة على شجرتك خلال دقائق، وبعد إرسالها تعود مقفولة": "We unlock the ornament for one gift on your tree within minutes. After you send that gift, it locks again.", "إنستا باي · محفظة الهاتف": "InstaPay · mobile wallet", "نسخ": "Copy","كود الشجرة": "Tree code", "انسخ الكود": "Copy code","تأكيد بسيط": "Quick check","الرقم ده عنده شجرة بالفعل —": "This number already has a tree —", "افتح شجرتي": "Open my tree", "رقم التليفون (اختياري)": "Phone number (optional)", "كلمة السر (اختياري)": "Password (optional)", "ضيف رقمك لو عايز ترجع لشجرتك من أي جهاز — لو مش عايز، سيبها فاضية والشجرة بتتعمل عادي.": "Add your number if you want to open your tree from any device. If you prefer not to, leave it empty and the tree is still created.", "رقم التليفون مش كامل — اكتبه مع كود الدولة": "The phone number is incomplete. Enter it with the country code", "احفظ الكود ده": "Save this code", " — هو اللي بيفتح شجرتك على أي جهاز.": " — it is what opens your tree on any device.", "جرّبت كتير في وقت قصير — استنى": "Too many tries in a short time. Wait", "دقيقة وجرّب تاني": "minutes and try again", "الرقم ده عمل شجر كتير في وقت قصير — استنى": "This number made too many trees in a short time. Wait",  "الإجابة": "Answer", "اكتب إجابة التأكيد": "Enter the answer", "إجابة التأكيد مش صح — جرّب تاني": "That answer isn't right. Try again", "حصلت مشكلة، جرّب تاني بعد شوية": "Something went wrong. Try again in a bit", "الرقم ده عمل شجرتين النهاردة — جرّب بكرة أو برقم تاني": "This number already made two trees today. Try tomorrow or with another number", "فيه شجرة بنفس الاسم على نفس الرقم بالفعل": "A tree with the same name already exists on this number", "اكتب رقم تليفونك كامل مع كود الدولة": "Enter your full phone number with the country code",  "تواصل معنا عبر واتساب": "Chat with us on WhatsApp", "أرسل اللقطة عبر واتساب": "Send the screenshot on WhatsApp", "تم النسخ": "Copied", "هذا ليس الموقع الأصلي. الموقع الأصلي:": "This is not the original site. The original site:", "فُتحت الهدايا": "Gifts are open", "خلّي هديتك برو": "Make your gift Pro", "رقّي هديتي": "Upgrade my gift", "اختياري تمامًا — هديتك اتبعتت خلاص": "Completely optional. Your gift is already on its way.", "أريد ترقية هدية موجودة إلى زينة ": "I want to upgrade an existing gift to ", "جنيه": "EGP", "الرسائل: مقفولة": "Messages: locked", "الرسائل: مفتوحة": "Messages: open", "كارت الهدية": "Gift card", "شارك العدد": "Share the count", "اعمل شجرة لصديقك": "Make a tree for a friend", "تيليجرام": "Telegram", "ماسنجر": "Messenger", "هل حوّلت المبلغ؟": "Have you made the transfer?", "رقم عملية إنستا باي": "InstaPay transaction number", "أرسلت الرقم، فعّلوا الزينة": "I sent it, activate my ornament", "اكتب رقم العملية الظاهر في إنستا باي": "Enter the transaction number shown in InstaPay", "الشبكة غير متاحة، حاول مرة أخرى": "No connection, please try again", "جارٍ الإرسال…": "Sending…", "رقم العملية غير مقبول، راجعه وحاول مرة أخرى": "The transaction number was not accepted. Check it and try again", "وصل طلبك. ستُفعَّل الزينة بمجرد التأكد من التحويل.": "Your request arrived. The ornament will be activated once the transfer is confirmed.", "تم الإرسال": "Sent", "زيارات الشجرة: النهاردة": "Tree visits: today", "الإجمالي": "Total", "وصلت": "arrived", "مشكلة في الاتصال — بنعرض آخر نسخة محفوظة، وبنحاول نرجّع البيانات دلوقتي.": "Connection problem. Showing the last saved copy and trying to reload the data.", "مش مسموح بالإرسال من الجهاز ده دلوقتي، جرّب بعد يوم من شبكة تانية": "Sending is not allowed from this device right now. Try again after a day or from another network.", "فيه كلام غير مناسب في النص، عدّله وحاول تاني": "The text contains inappropriate words. Edit it and try again.", "اعمل شجرتك على شجرة الأمنيات ودع أصدقاءك يتركون لك هدايا 🎄": "Make your own tree on Wishing Tree and let your friends leave you gifts 🎄", "أهديتُ هدية على هذه الشجرة 🎄": "I left a gift on this tree 🎄", "هنرقّي هديتك الموجودة على الشجرة خلال دقائق.": "We will upgrade your existing gift on the tree within minutes.", "بنراجع التحويل، وبعد التأكد بنفعّل الزينة على هدية واحدة في شجرتك": "We review the transfer, and once it is confirmed we unlock the ornament for one gift on your tree", "التفعيل لهدية واحدة بس — بعد ما تبعت الهدية، الزينة بترجع مقفولة وتحتاج تفعيل جديد.": "Activation covers one gift only. After you send it, the ornament locks again and needs a new activation.", "الزينة مش بتتفعّل تلقائيًا — بنراجع التحويل الأول، والطلب من غير تحويل حقيقي بيترفض.": "The ornament is not activated automatically. We check the transfer first, and requests without a real transfer are rejected.", "أرسلت التحويل — راجعوا الطلب": "I sent the transfer, review my request", "رقم عملية إنستا باي (6 أرقام على الأقل)": "InstaPay transaction number (at least 6 digits)", "اكتب رقم العملية كامل زي ما هو ظاهر في إنستا باي": "Enter the full transaction number as it appears in InstaPay", "وصل طلبك للمراجعة. التفعيل بيحصل بعد التأكد من التحويل، مش تلقائيًا.": "Your request is under review. Activation happens after the transfer is confirmed, not automatically.", "طلبات كتير في وقت قصير، جرّب بعد شوية": "Too many requests in a short time. Try again shortly.", "هنرقّي هديتك الموجودة على الشجرة بعد التأكد من التحويل.": "We will upgrade your existing gift on the tree once the transfer is confirmed.", "بنجهز الصورة…": "Preparing the image…", "اضغط مطولًا على الصورة لحفظها في صورك": "Long-press the image to save it to your photos", "حفظ الصورة": "Save image", "برو": "PRO", "اختياري تمامًا، فهديتك أُرسلت بالفعل": "Completely optional. Your gift has already been sent.", "إنشاء الشجرة وترك الهدايا والزينة المجانية دون أي رسوم أو اشتراك. وتتوفر زينة برو اختيارية، ويُكتب سعرها بجانبها قبل أن تطلبها.": "Creating a tree, leaving gifts and the free ornaments cost nothing and need no subscription. Optional PRO ornaments are available, with the price shown next to each before you order.", "زينة برو": "PRO ornaments", "حوّل الفلوس وابعت سكرين على الرقم ده وأنا هفعّلك.": "Transfer the money and send a screenshot to this number, and I'll activate it for you.", "فيونكة": "Bow","عصا كاندي": "Candy cane","كوب شوكولاتة": "Hot cocoa","كب كيك": "Cupcake","حمامة": "Dove","طبلة": "Drum","رجل الزنجبيل": "Gingerbread man","هولي": "Holly","بوق": "Horn","حصان خشبي": "Rocking horse","أجراس": "Jingle bells","فانوس": "Lantern","شجرة صغيرة": "Little tree","لوليبوب": "Lollipop","جوانتي": "Mitten","نوت كراكر": "Nutcracker","بطريق": "Penguin","كوز صنوبر": "Pinecone","زهرة بوينسيتيا": "Poinsettia","دب قطبي": "Polar bear","قبعة بابا نويل": "Santa hat","حذاء تزحلق": "Ice skate","زحليقة": "Sled","رجل ثلج": "Snowman","قطار": "Train","شارك الشجرة على واتساب": "Share the tree on WhatsApp", "ريمون عصام": "Remoon Esam", "هديتك لصاحب الشجرة ستظهر أكبر وأوضح بزينة برو": "Your gift will stand out bigger and clearer on the owner's tree with a PRO ornament"};
var AR=['EG','SA','AE','KW','QA','BH','OM','JO','LB','SY','IQ','YE','PS','LY','TN','DZ','MA','SD','MR','SO','DJ','KM'];
var LS={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var _lp='';try{_lp=new URLSearchParams(location.search).get('lang')||''}catch(e){}
if(_lp==='en'||_lp==='ar'){try{LS.set('xt_lang',_lp)}catch(e){}}
var manual=LS.get('xt_lang');
var lang=manual||null;
/* tree pages speak the tree's language (set by app.js after it loads the tree) */
var TL='';try{var _tm=location.pathname.match(/^\/t\/([A-Z0-9]{8})/i);if(_tm){TL=(sessionStorage.getItem('xt_tl_'+_tm[1].toUpperCase())||'')}}catch(e){}
if(!manual&&(TL==='ar'||TL==='en'))lang=TL;
window.XT_SET_LANG=function(l){lang=l;window.XT_LANG=l;try{document.documentElement.lang=l;document.documentElement.dir=(l==='en'?'ltr':'rtl')}catch(e){}};
/* ٢٥ ديسمبر (#١٢): لغة المتصفح أولًا — الـIP مش إشارة موثوقة. عربي في المتصفح = عربي فورًا بلا سؤال للسيرفر */
function navSaysAr(){try{var l=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||''];for(var i=0;i<l.length;i++){if(String(l[i]||'').toLowerCase().indexOf('ar')===0)return true}return false}catch(e){return false}}
function guess(){if(navSaysAr())return 'ar';
 var c=LS.get('xt_cc');if(c)return AR.indexOf(c)>=0?'ar':'en';
 var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 return /^(Africa\/(Cairo|Tripoli|Tunis|Algiers|Casablanca|Khartoum)|Asia\/(Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat|Amman|Beirut|Damascus|Baghdad|Aden|Gaza|Hebron))/.test(tz)?'ar':'en'}
if(!lang)lang=guess();
window.XT_LANG=lang;
/* set the language on <html> now, before the country lookup resolves, so anything
   that renders in the first frame (the countdown) already speaks the right language */
try{document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl'}catch(e){}
/* كشف الدولة من السيرفر: بنستخدمها قبل أول رسم بدل ما نعمل reload */
var ccP=null;
try{window.XT_CC=window.XT_CC||fetch('https://remoon-geo.pages.dev/geo').then(function(r){return r.json()}).catch(function(){return null});
 ccP=window.XT_CC.then(function(j){var c=(j&&j.country)||'';if(c){LS.set('xt_cc',c);LS.set('xt_cc_ts',String(Date.now()))};return c}).catch(function(){return ''})}catch(e){}
function applyCC(c){if(manual||!c)return;
 /* بلد مش معروف (XX/T1/فراغ) أو VPN: منقلبش لغة الزائر بالإنجليزي، بنسيب تخمين المتصفح */
 if(c==='XX'||c==='T1')return;
 var want=AR.indexOf(c)>=0?'ar':'en';if(want!==lang){lang=want;window.XT_LANG=lang}}
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
/* ٢٥ ديسمبر: شيت الحذف/الإخفاء (#/delete) كان عربي بالكامل في الوضع الإنجليزي — النصوص هنا */
Object.assign(D,{
"إخفاء شجرتك أو مسحها":"Hide or delete your tree",
"الإخفاء بيوقف اللينك وبيحفظ كل حاجة — وترجّعها في أي وقت":"Hiding stops the link and keeps everything. You can bring it back any time",
"الإخفاء:":"Hiding:",
"الشجرة وهداياها بيفضلوا زي ما هم، بس اللينك بيقف ومحدش يقدر يفتح الشجرة، ومش بتظهر في العدادات.":"The tree and its gifts stay exactly as they are, but the link stops working, nobody can open the tree, and it no longer shows in the counters.",
"الرجوع:":"Bringing it back:",
"من «شجراتك المخفية» في الصفحة الرئيسية — كل حاجة بترجع زي ما كانت بالظبط.":"From 'Your hidden trees' on the home page. Everything comes back exactly as it was.",
"المسح النهائي:":"Final deletion:",
"يدوي بطلب منك على واتساب، ومش ممكن التراجع عنه.":"It is manual, by request from you on WhatsApp, and it cannot be undone.",
"الإخفاء بيتم بمفتاح شجرتك الموجود على الجهاز ده.":"Hiding uses your tree key, which is on this device.",
"اخفي شجرتي":"Hide my tree",
"طلب المسح النهائي عبر واتساب":"Request final deletion on WhatsApp",
"رجوع":"Back",
"متأكد؟ اللينك هيقف — اضغط تاني":"Sure? The link will stop. Tap again",
"تم إخفاء الشجرة":"Tree hidden",
"شجرتك اتخفت. اللينك مش شغال دلوقتي، وكل الهدايا محفوظة. ترجّعها من «شجراتك المخفية» في الصفحة الرئيسية.":"Your tree is hidden. The link is off right now and every gift is kept. Bring it back from 'Your hidden trees' on the home page.",
"الشجرة مخفية بالفعل":"The tree is already hidden",
"تعذّر الإخفاء، جرّب تاني":"Couldn't hide it, try again",

"الملف ده مش صورة مناسبة، اختر صورة أخرى": "That file isn't a usable image — pick another one",
"الاسم أو اسم الشجرة طويل — قصّره شوية وجرّب تاني": "The name or tree name is too long — shorten it and try again",
"تعذّر الإرسال — اتأكد من النت وجرّب تاني": "Couldn't send — check your connection and try again",
"مقدرناش نرسل الهدية، اللينك مش صالح وحاول مرة أخرى": "Couldn't send the gift — this link isn't valid, try again",
"بعتت كتير — استنى لحظة": "Too many gifts — wait a moment",
"النت بطيء — جرّب تاني بعد لحظة": "Slow connection — try again in a moment",
"الرسالة أطول من الحد": "The message is longer than the limit",
"التسجيل طويل — جرّب تسجيل أقصر": "That recording is too long — try a shorter one"
});
var keys=Object.keys(D).sort(function(a,b){return b.length-a.length});
var re=new RegExp(keys.filter(function(k){return k.length>=8}).map(esc).join('|'),'g');
var DG={'0':'0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9'};
function tr(s){if(!/[\u0600-\u06FF]/.test(s))return s;var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),c=m[2];
 /* نص ثنائي زي «كود الشجرة / Tree code»: في الإنجليزي ناخد الجزء الإنجليزي بس */
 if(c.indexOf('/')>0){var bi=c.match(/^([\s\S]*[\u0600-\u06FF][\s\S]*?)\s*\/\s*([^\/]*[A-Za-z][^\/]*)$/);
  if(bi&&!/[\u0600-\u06FF]/.test(bi[2]))return m[1]+bi[2].replace(/\s+$/,'')+m[3]}
 if(Object.prototype.hasOwnProperty.call(D,c))return m[1]+D[c]+m[3];
 c=c.replace(/^هدايا\s+/,'Gifts for ').replace(/^حوّل\s+(?=[\d0-9])/,'Transfer ').replace(/([\d0-9]+)\s*جنيه/g,'$1 EGP').replace(/([\d0-9]+)\s*هدية(\s+على الشجرة)?/g,function(m,n,o){n=n.replace(/[0-9]/g,function(x){return DG[x]});return n+(n==='1'?' gift':' gifts')+(o?' on the tree':'')}).replace(/ادفع\s*\$\s*(\d+)/g,'Pay $$$1').replace(/من الزر أدناه/g,'using the button below').replace(/(\d+)\s*\$/g,function(m,n){return '$'+n}).replace(re,function(k,off,whole){var b=whole.charAt(off-1),a=whole.charAt(off+k.length);if(/[\u0600-\u06FF]/.test(b)||/[\u0600-\u06FF]/.test(a))return k;return D[k]}).replace(/[0-9]/g,function(d){return DG[d]});
 c=c.replace(/ساعتين\s*و?\s*/g,'2h ').replace(/يومين\s*و?\s*/g,'2d ').replace(/دقيقتين\s*و?\s*/g,'2m ').replace(/ثانيتين\s*و?\s*/g,'2s ');
 c=c.replace(/(\d+)\s*(?:يوم|أيام)\s*و?\s*/g,'$1d ').replace(/(\d+)\s*(?:ساعة|ساعات)\s*و?\s*/g,'$1h ').replace(/(\d+)\s*(?:دقيقة|دقائق)\s*و?\s*/g,'$1m ').replace(/(\d+)\s*(?:ثانية|ثواني)\s*/g,'$1s ').replace(/(\d+)\s*حرف/g,'$1 characters').replace(/\s+/g,' ').replace(/\s+$/,'');
 /* singular units carry no digit in Arabic ("ساعة" = one hour); only touch them inside a countdown
    that already has at least one converted unit, so normal sentences like "انتظر ساعة" stay intact */
 if(/\d+[dhms]/.test(c)){
  c=c.replace(/(^|\s)و?\s*ساعة\s*و?\s*/g,'$1'+'1h ').replace(/(^|\s)و?\s*يوم\s*و?\s*/g,'$1'+'1d ').replace(/(^|\s)و?\s*دقيقة\s*و?\s*/g,'$1'+'1m ').replace(/(^|\s)و?\s*ثانية\s*و?\s*/g,'$1'+'1s ')}
 return m[1]+c+m[3]}
var ATTR=['placeholder','aria-label','alt','title'];
function doNode(n){if(n.nodeType===3){var v=n.nodeValue,t=tr(v);if(t!==v)n.nodeValue=t;return}
 if(n.nodeType!==1)return;var tg=n.tagName;if(tg==='SCRIPT'||tg==='STYLE')return;
 for(var i=0;i<ATTR.length;i++){var a=n.getAttribute&&n.getAttribute(ATTR[i]);if(a){var t2=tr(a);if(t2!==a)n.setAttribute(ATTR[i],t2)}}
 if(tg==='META'&&n.getAttribute('content')){var c=n.getAttribute('content'),t3=tr(c);if(t3!==c)n.setAttribute('content',t3)}
 for(var k=n.firstChild;k;k=k.nextSibling)doNode(k)}
function button(){var f=document.querySelector('.ft'),b=document.createElement('button');b.type='button';b.id='langBtn';
 b.textContent=lang==='en'?'العربية':'إنجليزي';b.setAttribute('aria-label',lang==='en'?'Switch to Arabic':'التبديل إلى الإنجليزية');
 b.style.cssText='background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);color:inherit;border-radius:999px;padding:3px 11px;font:inherit;font-size:.78rem;cursor:pointer;margin:0 8px;position:relative;z-index:9;pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;touch-action:manipulation';
 b.onclick=function(){var nl=(lang==='en'?'ar':'en');LS.set('xt_lang',nl);try{sessionStorage.removeItem('xt_lg_fix')}catch(e){}/* ٣٠ ديسمبر: اللينك اللي جاي بـ?lang= كان بيغطّي على اختيار الزائر بعد الـreload، فالزرار كان بيعمل لا شيء */try{var u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',nl);location.replace(u.toString());return}}catch(e){}location.reload()};
 if(f){f.appendChild(b);/* keep the footer above the ornament layer so a hanging ornament can never sit on top of the language button */var st2=document.createElement('style');st2.textContent='.ft{position:relative;z-index:9}';document.head.appendChild(st2)}else{b.style.cssText+=';position:fixed;bottom:10px;left:10px;z-index:30';document.body.appendChild(b)}}
function start(){button();if(lang!=='en'){var fs=document.querySelector('.ft span[dir=ltr]');if(fs&&!fs.hasAttribute('data-own')&&/Egypt/.test(fs.textContent))fs.textContent=fs.textContent.replace('Egypt','مصر');return}var st=document.createElement('style');st.textContent='html[dir=ltr] #gBack svg,html[dir=ltr] .sh .circ svg.bk{transform:scaleX(-1)}';document.head.appendChild(st);
 doNode(document.documentElement);
 new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')doNode(m.target);else if(m.type==='attributes')doNode(m.target);else for(var j=0;j<m.addedNodes.length;j++)doNode(m.addedNodes[j])}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});}
function begin(){if(lang==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr'}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()}
if(ccP&&!manual&&!navSaysAr()&&!(LS.get('xt_cc')&&(Date.now()-parseInt(LS.get('xt_cc_ts')||'0',10)<21600000))){Promise.race([ccP,new Promise(function(r){setTimeout(function(){r('')},600)})]).then(function(c){applyCC(c);begin()}).catch(begin)}else begin();
})();
