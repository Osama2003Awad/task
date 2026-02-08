import LocalizedStrings from "react-localization";

const contactStrings = new LocalizedStrings({
  en: {
    headerTitle: "Let’s talk",
    headerDesc:
      "Have a question, a project idea, or just want to say hello?\nWe’d love to hear from you.",

    emailTitle: "Email",
    phoneTitle: "Phone",
    locationTitle: "Location",

    formTitle: "Send us a message",
    namePh: "Your name",
    emailPh: "Your email",
    messagePh: "Your message",
    sendBtn: "Send Message",
  },

  ar: {
    headerTitle: "تواصل معنا",
    headerDesc:
      "هل لديك سؤال، أو فكرة مشروع، أو تريد فقط قول مرحباً؟\nيسعدنا أن نسمع منك.",

    emailTitle: "البريد الإلكتروني",
    phoneTitle: "الهاتف",
    locationTitle: "الموقع",

    formTitle: "أرسل لنا رسالة",
    namePh: "اسمك",
    emailPh: "بريدك الإلكتروني",
    messagePh: "رسالتك",
    sendBtn: "إرسال الرسالة",
  },
});

export default contactStrings;
