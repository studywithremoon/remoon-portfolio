/* © 2026 Remoon Esam — Egypt. All rights reserved. Unauthorized copying, reuse or redistribution is prohibited. */
/* ===== إعدادات الموقع: كل حاجة هنا ===== */
window.TREE_CONFIG = {
  WHATSAPP_NUMBER: "201223352462",   // واتساب لاستلام سكرين التحويل (بدون + أو صفر)
  INSTAPAY_NUMBER: "01223352462",    // رقم انستا باي اللي بيتحوّل عليه
  CURRENCY: "جنيه",
  NOTIFY_EMAIL: "remooesam8@gmail.com",   // إشعار طلبات التفعيل (FormSubmit، بدون مفاتيح)
  CONTACT_MSG: "عايز شجرة خاصة",
  /* أسعار ثابتة لكل عملة (مفيش تحويل). مصر = جنيه، أي بلد تاني = دولار */
  PRICES: {
    EGP: { sapphire: 50, emerald: 60, ruby: 80, wreath: 100, crystal: 140, crown2: 200 },
    USD: { sapphire: 2, emerald: 3, ruby: 4, wreath: 5, crystal: 7, crown2: 10 }
  },
  /* دفع دولي للأجانب: متقفول لحد ما ريمون يجهز حسابه. للتفعيل: enabled:true و url (https) و label (مثلا PayPal) بعد ما ريمون يراجعهم */
  INTL_PAY: { enabled: false, label: "", url: "" },
  USD_ENABLED: true,
  COUNTRY: ""   /* بيتملي من /api/country (cf-ipcountry) */
};
(function(){var C=window.TREE_CONFIG;
 try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(tz&&tz!=="Africa/Cairo"&&!/^Africa\/Cairo/.test(tz)&&C.COUNTRY==="")C._fb="USD"}catch(e){}
 try{(window.XT_CC||fetch("https://remoon-geo.pages.dev/geo").then(function(r){return r.json()})).then(function(j){if(j&&j.country)C.COUNTRY=j.country}).catch(function(){})}catch(e){}
 C.cur=function(){if(!C.USD_ENABLED)return"EGP";var k=C.COUNTRY;if(k)return k==="EG"?"EGP":"USD";return C._fb==="USD"?"USD":"EGP"};
 C.curLabel=function(){return C.cur()==="USD"?"$":"جنيه"};
})();
