/* © 2026 Remoon Esam — Egypt. All rights reserved. Unauthorized copying, reuse or redistribution is prohibited. */
/* ===== إعدادات الموقع: كل حاجة هنا ===== */
window.TREE_CONFIG = {
  WHATSAPP_NUMBER: "201223352462",   // واتساب لاستلام سكرين التحويل (بدون + أو صفر)
  INSTAPAY_NUMBER: "01223352462",    // رقم انستا باي اللي بيتحوّل عليه
  CURRENCY: "جنيه",
  NOTIFY_EMAIL: "remooesam8@gmail.com",   // إشعار طلبات التفعيل (FormSubmit، بدون مفاتيح)
  CONTACT_MSG: "عايز شجرة خاصة",
  /* دفع دولي للأجانب: متقفول لحد ما ريمون يجهز حسابه. للتفعيل: enabled:true و url (https) و label (مثلا PayPal) بعد ما ريمون يراجعهم */
  INTL_PAY: { enabled: false, label: "", url: "" },
  USD_ENABLED: true,
  COUNTRY: ""   /* بيتملي من /api/country (cf-ipcountry) */
};
(function(){var C=window.TREE_CONFIG;
 try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(tz&&tz!=="Africa/Cairo"&&!/^Africa\/Cairo/.test(tz)&&C.COUNTRY==="")C._fb="USD"}catch(e){}
 try{var _cc=null;try{_cc=sessionStorage.getItem("xt_cc")}catch(e){}if(_cc){C.COUNTRY=_cc}else{(window.XT_CC||(window.XT_CC=fetch("https://remoon-geo.pages.dev/geo").then(function(r){return r.json()}))).then(function(j){if(j&&j.country){C.COUNTRY=j.country;try{sessionStorage.setItem("xt_cc",j.country)}catch(e){}}}).catch(function(){})}}catch(e){}
 C.cur=function(){if(!C.USD_ENABLED)return"EGP";var k=C.COUNTRY;if(k)return k==="EG"?"EGP":"USD";return C._fb==="USD"?"USD":"EGP"};
 C.curLabel=function(){return C.cur()==="USD"?"$":"جنيه"};
})();
