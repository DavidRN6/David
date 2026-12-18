import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

/*
  بيانات سيكشن Contact. عدّل هنا بس.

  whatsapp.number : رقمك بالصيغة الدولية، أرقام بس من غير + ولا مسافات (مصر: 20 وبعدها الرقم من غير الصفر)
                    مثال: "201012345678".  لو سبته فاضى كارت الواتساب مش بيظهر فى الموقع.
  whatsapp.display: الرقم زى ما عايزه يظهر للزائر (اختيارى)، مثال: "+20 101 234 5678"
  socials         : أى واحد href بتاعه فاضى مش بيظهر. ضيف لينكاتك وهتظهر لوحدها.
*/
export const contact = {
  label: "Contact",
  title: ["Got a project?", "Let's talk."],
  intro: "Pick whichever way suits you best. I'd love to hear about your idea.",
  badge: "SAY HELLO • LET'S TALK • SAY HELLO • LET'S TALK • ",

  email: {
    address: "david.raoofz@gmail.com",
    subject: "Project inquiry",
    body: "Hi David,\n\nI found you through your portfolio and I'd like to talk about a project.\n\n",
  },

  whatsapp: {
    number: "201221026369",
    display: "+20 122 102 6369",
    message:
      "Hi David, I found you through your portfolio and I'd like to talk about a project.",
  },

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/david-raoof-08b643258/",
      icon: FaLinkedinIn,
    },
    { label: "GitHub", href: "https://github.com/DavidRN6", icon: FaGithub },
    {
      label: "Instagram",
      href: "https://www.instagram.com/david_raoof/",
      icon: FaInstagram,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/David.yugioh",
      icon: FaFacebookF,
    },
  ],
};
