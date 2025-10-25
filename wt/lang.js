(function() {
  const translations = {
    en: {
      nav: {
        home: "Home",
        emergency_info: "Emergency Info",
        doctors: "Doctors",
        appointments: "Appointments",
        donations: "Donations",
        emergency_booking: "Emergency Booking",
        requests: "Requests",
        donors: "Donors",
        patients: "Patients",
        contact: "Contact"
      },
      firstaid: {
        title: "Immediate First Aid Guides",
        lead: "Quick, lifesaving steps you can follow before help arrives.",
        cpr: "CPR Guidelines (with video) →",
        read_guide: "Read full guide →"
      },
      emergency_booking: {
        title: "Emergency Booking — Organs & Blood",
        lead: "Request required organ or blood urgently. We’ll record your need so responders can reach you quickly.",
        organ_title: "Request an Organ",
        blood_title: "Request Blood",
        submit_organ: "Submit Organ Request",
        submit_blood: "Submit Blood Request",
        view_donors: "View Donors"
      },
      appointments: {
        title: "Book an Appointment",
        lead: "Fill out the form to request a visit. We’ll confirm by phone or email.",
        submit: "Request Appointment",
        see_doctors: "See Doctors"
      },
      contact: {
        title: "Contact Us",
        lead: "Reach out for assistance, feedback, or general queries.",
        visit: "Visit SVIMS"
      }
    },
    hi: {
      nav: {
        home: "होम",
        emergency_info: "आपातकालीन जानकारी",
        doctors: "डॉक्टर",
        appointments: "अपॉइंटमेंट",
        donations: "दान",
        emergency_booking: "आपातकालीन बुकिंग",
        requests: "अनुरोध",
        donors: "दाताओं",
        patients: "रोगी",
        contact: "संपर्क"
      },
      firstaid: {
        title: "तत्काल प्राथमिक चिकित्सा मार्गदर्शिकाएँ",
        lead: "मदद आने से पहले आप पालन कर सकने वाले त्वरित, जीवनरक्षक कदम।",
        cpr: "सीपीआर दिशानिर्देश (वीडियो सहित) →",
        read_guide: "पूरा मार्गदर्शक पढ़ें →"
      },
      emergency_booking: {
        title: "आपातकालीन बुकिंग — अंग और रक्त",
        lead: "आवश्यक अंग या रक्त की तुरंत आवश्यकता दर्ज करें ताकि उत्तरदाता आप तक जल्दी पहुँच सकें।",
        organ_title: "अंग का अनुरोध करें",
        blood_title: "रक्त का अनुरोध करें",
        submit_organ: "अंग अनुरोध सबमिट करें",
        submit_blood: "रक्त अनुरोध सबमिट करें",
        view_donors: "दाताओं को देखें"
      },
      appointments: {
        title: "अपॉइंटमेंट बुक करें",
        lead: "भेंट का अनुरोध करने के लिए फॉर्म भरें। हम फोन या ईमेल से पुष्टि करेंगे।",
        submit: "अपॉइंटमेंट का अनुरोध करें",
        see_doctors: "डॉक्टर देखें"
      },
      contact: {
        title: "संपर्क करें",
        lead: "सहायता, प्रतिक्रिया, या सामान्य प्रश्नों के लिए संपर्क करें।",
        visit: "SVIMS देखें"
      }
    },
    ta: {
      nav: {
        home: "முகப்பு",
        emergency_info: "அவசர தகவல்",
        doctors: "மருத்துவர்கள்",
        appointments: "நேரம் பதிவு",
        donations: "நன்கொடைகள்",
        emergency_booking: "அவசர பதிவு",
        requests: "கோரிக்கைகள்",
        donors: "தானதாரர்கள்",
        patients: "நோயாளிகள்",
        contact: "தொடர்பு"
      },
      firstaid: {
        title: "உடனடி முதல் உதவி வழிகாட்டிகள்",
        lead: "உதவி வரும் வரை நீங்கள் பின்பற்றக்கூடிய விரைவான, உயிர்காக்கும் படிகள்.",
        cpr: "சிபிஆர் வழிமுறைகள் (வீடியோ உடன்) →",
        read_guide: "முழு வழிகாட்டியைப் படிக்கவும் →"
      },
      emergency_booking: {
        title: "அவசர பதிவு — உறுப்புகள் & இரத்தம்",
        lead: "தேவைப்படும் உறுப்பு அல்லது இரத்தத்தை அவசரமாக கோருங்கள். உதவி விரைவாக சேர நாங்கள் பதிவு செய்கிறோம்.",
        organ_title: "உறுப்பு கோரிக்கை",
        blood_title: "இரத்த கோரிக்கை",
        submit_organ: "உறுப்பு கோரிக்கையை சமர்ப்பிக்கவும்",
        submit_blood: "இரத்த கோரிக்கையை சமர்ப்பிக்கவும்",
        view_donors: "தானதாரர்களைக் காணவும்"
      },
      appointments: {
        title: "அப்பாயிண்ட்மெண்ட் பதிவு",
        lead: "வருகையை கோர படிவத்தை நிரப்பவும். தொலைபேசி அல்லது மின்னஞ்சலில் உறுதிப்படுத்துவோம்.",
        submit: "அப்பாயிண்ட்மெண்ட் கோரிக்கை",
        see_doctors: "மருத்துவர்களைக் காணவும்"
      },
      contact: {
        title: "தொடர்பு கொள்ளுங்கள்",
        lead: "உதவி, கருத்து அல்லது பொது கேள்விகளுக்கு தொடர்பு கொள்ளுங்கள்.",
        visit: "SVIMS பார்க்க"
      }
    },
    te: {
      nav: {
        home: "హోమ్",
        emergency_info: "అత్యవసర సమాచారం",
        doctors: "వైద్యులు",
        appointments: "అపాయింట్‌మెంట్‌లు",
        donations: "దానాలు",
        emergency_booking: "అత్యవసర బుకింగ్",
        requests: "అభ్యర్థనలు",
        donors: "దాతలు",
        patients: "రోగులు",
        contact: "సంప్రదించండి"
      },
      firstaid: {
        title: "తక్షణ ప్రథమ చికిత్స మార్గదర్శకాలు",
        lead: "సహాయం చేరుకునే వరకు మీరు అనుసరించగల త్వరిత, ప్రాణరక్షక దశలు.",
        cpr: "సీపీఆర్ మార్గదర్శకాలు (వీడియోతో) →",
        read_guide: "పూర్తి గైడ్ చదవండి →"
      },
      emergency_booking: {
        title: "అత్యవసర బుకింగ్ — అవయవాలు & రక్తం",
        lead: "అవసరమైన అవయవం లేదా రక్తాన్ని అత్యవసరంగా అభ్యర్థించండి. ప్రతిస్పందకులు త్వరగా చేరేందుకు రికార్డు చేస్తాము.",
        organ_title: "అవయవ అభ్యర్థన",
        blood_title: "రక్త అభ్యర్థన",
        submit_organ: "అవయవ అభ్యర్థన సమర్పించండి",
        submit_blood: "రక్త అభ్యర్థన సమర్పించండి",
        view_donors: "దాతలను చూడండి"
      },
      appointments: {
        title: "అపాయింట్‌మెంట్ బుక్ చేయండి",
        lead: "సందర్శన కోసం ఫారమ్ పూరించండి. మేము ఫోన్ లేదా ఇమెయిల్ ద్వారా నిర్ధారిస్తాము.",
        submit: "అపాయింట్‌మెంట్ అభ్యర్థించండి",
        see_doctors: "వైద్యులను చూడండి"
      },
      contact: {
        title: "మమ్మల్ని సంప్రదించండి",
        lead: "సహాయం, అభిప్రాయం లేదా సాధారణ ప్రశ్నల కోసం సంప్రదించండి.",
        visit: "SVIMS చూడండి"
      }
    }
  };

  const Lang = {
    get() { return localStorage.getItem('language') || 'en'; },
    set(v) { localStorage.setItem('language', v); Lang.apply(); },
    t(key) {
      const parts = key.split('.');
      let cur = translations[Lang.get()];
      for (const p of parts) { if (!cur) break; cur = cur[p]; }
      return typeof cur === 'string' ? cur : null;
    },
    apply() {
      document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        const txt = Lang.t(key);
        if (txt) el.textContent = txt;
      });
      const select = document.getElementById('language-select');
      if (select) select.value = Lang.get();
    },
    init() {
      const select = document.getElementById('language-select');
      if (select && !select._bound) {
        select._bound = true;
        select.addEventListener('change', function() { Lang.set(this.value); });
      }
      Lang.apply();
    }
  };

  window.AppLang = Lang;
  document.addEventListener('DOMContentLoaded', Lang.init);
})();


