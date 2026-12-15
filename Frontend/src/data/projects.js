import { projectImage } from "../assets/assets";

/*
  Works بيعرض المشاريع اللى featured: true بس، بنفس الترتيب.
  عشان تضيف مشروع: انسخ object وغيّر بياناته (والصورة تتحط فى src/assets/projects/).

  title / meta / description : النصوص
  image.src                  : projectImage("اسم الملف.webp")
  image.fit                  : "cover" (الافتراضى، للـ screenshots) أو "contain" (للـ mockups الشفافة)
  bg                         : خلفية الـ card (بتظهر مع contain أو لو الصورة ناقصة)
  link / linkLabel           : اللينك الأساسى (live site)
  code                       : لينك GitHub (اختيارى، null لو الريبو private)
*/

export const projects = [
  {
    id: "recovery-knights-system",
    title: "Recovery Knights System",
    meta: "Management system · Healthcare · React",
    description:
      "A complete management system for Forsan Al Taafi: patient records, medical examinations, unit and resort locations, and financial operations in one centralized platform.",
    image: {
      src: projectImage("Recovery Knights System.webp"),
      alt: "Recovery Knights management system",
    },
    bg: "linear-gradient(135deg, #fdf0e3, #f6d3b0)",
    link: "https://hospital-system-pi-eight.vercel.app/",
    code: null,
    featured: true,
  },
  {
    id: "recovery-knights",
    title: "Recovery Knights",
    meta: "Landing page · Healthcare · React",
    description:
      "A responsive landing page for Forsan Al Taafi, a rehabilitation hospital for addiction treatment and mental health care, presenting its services, facilities and approach.",
    image: {
      src: projectImage("recovery.webp"),
      alt: "Recovery Knights landing page",
    },
    bg: "linear-gradient(135deg, #eaf4ec, #c4e0cb)",
    link: "https://www.recoveryknights.com/",
    code: null,
    featured: true,
  },
  {
    id: "dr-youssef-system",
    title: "Dr Youssef System",
    meta: "Clinic management system · React",
    description:
      "A role-based clinic system for doctors and secretaries: appointments, online bookings, patient records, workshops, AI-assisted reports, treatment follow-up and patient homework.",
    image: {
      src: projectImage("Dr Youssef  System.webp"),
      alt: "Dr Youssef clinic management system",
    },
    bg: "linear-gradient(135deg, #eef1f6, #cfd8e6)",
    link: "https://demo-youssef-eight.vercel.app/",
    code: null,
    featured: true,
  },
  {
    id: "dr-youssef",
    title: "Dr Youssef",
    meta: "Clinic website · Online booking · React",
    description:
      "A mental health clinic website introducing the doctor, services and workshops, with online booking and a space where patients receive, complete and submit exercises for review.",
    image: {
      src: projectImage("Dr Youssef.webp"),
      alt: "Dr Youssef clinic website",
    },
    bg: "linear-gradient(135deg, #f3eefc, #d9cdf1)",
    link: "https://dr-youssef.vercel.app/",
    code: null,
    featured: true,
  },
  {
    id: "canvas",
    title: "Canvas",
    meta: "Portfolio website · Art gallery · React",
    description:
      "A portfolio website for Canvas Art Gallery in Hurghada, showcasing Sherif William's artwork through an elegant responsive design with smooth animations.",
    image: {
      src: projectImage("canvas.webp"),
      alt: "Canvas art gallery website",
    },
    bg: "linear-gradient(135deg, #f7f1e6, #e4d5b8)",
    link: "https://www.canvaseg.com/",
    code: null,
    featured: true,
  },
  {
    id: "technocrete",
    title: "Technocrete Constructions",
    meta: "Company website · React · Tailwind CSS · Framer Motion",
    description:
      "A responsive company website with smooth animations, a modern design, and project and service showcases built to boost client engagement.",
    image: {
      src: projectImage("technocrete-constructions.webp"),
      alt: "Technocrete Constructions website",
    },
    bg: "linear-gradient(135deg, #eef0f2, #ccd1d6)",
    link: "https://technocrete-constructions.com/",
    code: "https://github.com/DavidRN6/Techno-Crete",
    featured: true,
  },
  {
    id: "wanda",
    title: "Wanda",
    meta: "E-commerce · MERN stack",
    description:
      "A clothing store where users browse products, pick color and size, place orders and contact the seller on social media. Built with React, Tailwind CSS, Node.js, Express and MongoDB.",
    image: { src: projectImage("wanda.webp"), alt: "Wanda clothing store" },
    bg: "linear-gradient(135deg, #f6efe9, #e0cdbd)",
    link: "https://wanda-frontend.vercel.app/",
    code: "https://github.com/DavidRN6/Wanda",
    featured: true,
  },
  {
    id: "hagogah",
    title: "Hagogah",
    meta: "Restaurant website · React",
    description:
      "A website for Hagogah restaurant where customers view the menu, order food, explore dishes with prices, and reach the restaurant's social media pages.",
    image: {
      src: projectImage("Hagogah.webp"),
      alt: "Hagogah restaurant website",
    },
    bg: "linear-gradient(135deg, #fdf0e3, #f6d3b0)",
    link: "https://davidrn6.github.io/Hagogah/",
    code: "https://github.com/DavidRN6/Hagogah",
    featured: true,
  },
  {
    id: "vesto",
    title: "Vesto",
    meta: "E-commerce · MERN stack",
    description:
      "A clothing store where users browse products, pick color and size, place orders and contact the seller on social media. Built with React, Tailwind CSS, Node.js, Express and MongoDB.",
    image: { src: projectImage("Vesto.webp"), alt: "Vesto clothing store" },
    bg: "linear-gradient(135deg, #f6efe9, #e0cdbd)",
    link: "https://vesto-fashion.vercel.app/",
    code: "https://github.com/DavidRN6/Vesto",
    featured: false,
  },
  {
    id: "sunud",
    title: "sunud Chat Bot",
    meta: "AI chatbot · Legal tech · React",
    description:
      "An AI-powered legal chatbot built with a team of law students to answer legal questions, explain concepts and support research in Egyptian law.",
    image: { src: projectImage("sunud.webp"), alt: "sunud legal chatbot" },
    bg: "linear-gradient(135deg, #eef3fb, #c9d8f0)",
    link: "https://sunud.vercel.app/",
    code: "https://github.com/DavidRN6/iLaw",
    featured: false,
  },
  {
    id: "art-of-spirit",
    title: "Art Of Spirit",
    meta: "E-commerce admin dashboard · MERN stack",
    description:
      "A full-stack e-commerce admin dashboard with order management, secure authentication and Cloudinary-based product handling. Built with React, Node.js, Express and MongoDB.",
    image: {
      src: projectImage("artofspirit.webp"),
      alt: "Art Of Spirit admin dashboard",
    },
    bg: "linear-gradient(135deg, #f1ecf7, #d6c8e6)",
    link: "https://art-of-spirit.vercel.app/",
    code: "https://github.com/DavidRN6/Art-Of-Spirit",
    featured: false,
  },
  {
    id: "shopsy",
    title: "Shopsy",
    meta: "E-commerce · React · Tailwind CSS",
    description:
      "A responsive clothing e-commerce app with dark mode, image sliders, search, scroll animations and a clean UI built from reusable components.",
    image: { src: projectImage("Shopsy.webp"), alt: "Shopsy clothing store" },
    bg: "linear-gradient(135deg, #eef1f6, #cfd8e6)",
    link: "https://davidrn6.github.io/Shopsy/",
    code: "https://github.com/DavidRN6/Shopsy",
    featured: false,
  },
  {
    id: "my-travel-journal",
    title: "My Travel Journal",
    meta: "Personal website · React",
    description:
      "A personal website with a clean responsive design and a travel journal section with a map, where users explore and share their travel experiences.",
    image: {
      src: projectImage("My Travel Journal.webp"),
      alt: "My Travel Journal website",
    },
    bg: "linear-gradient(135deg, #eaf4ec, #c4e0cb)",
    link: "https://davidrn6.github.io/my-travel-journal/",
    code: "https://github.com/DavidRN6/my-travel-journal",
    featured: false,
  },
  {
    id: "cruds",
    title: "CRUDS",
    meta: "Product management · JavaScript",
    description:
      "A product management app to add products with price, taxes, discount and quantity, automatically calculating totals for inventory and sales tracking.",
    image: {
      src: projectImage("CRUDS.webp"),
      alt: "CRUDS product management app",
    },
    bg: "linear-gradient(135deg, #f3eefc, #d9cdf1)",
    link: "https://davidrn6.github.io/CRUDS/",
    code: "https://github.com/DavidRN6/CRUDS",
    featured: false,
  },
  {
    id: "iphone",
    title: "Iphone",
    meta: "Interactive site · HTML · CSS · JavaScript",
    description:
      "A dynamic website showcasing iPhone categories where selecting a color updates the site's design, with a focus on interactivity and responsiveness.",
    image: { src: projectImage("Iphone.webp"), alt: "Iphone color showcase" },
    bg: "linear-gradient(135deg, #eef0f2, #ccd1d6)",
    link: "https://davidrn6.github.io/Iphone-project/",
    code: "https://github.com/DavidRN6/Iphone-project",
    featured: false,
  },
  {
    id: "xo",
    title: "XO Game",
    meta: "Interactive site · HTML · CSS · JavaScript",
    description: "First game for me",
    image: { src: projectImage("XO Game.webp"), alt: "XO color showcase" },
    bg: "linear-gradient(135deg, #eef0f2, #ccd1d6)",
    link: "https://davidrn6.github.io/XO-Game",
    code: "https://github.com/DavidRN6/XO-Game",
    featured: false,
  },
  {
    id: "adidas",
    title: "Adidas",
    meta: "Interactive site · HTML · CSS · JavaScript",
    description: "First project for me",
    image: { src: projectImage("adidas.webp"), alt: "Adidas color showcase" },
    bg: "linear-gradient(135deg, #eef0f2, #ccd1d6)",
    link: "https://davidrn6.github.io/Adidas",
    code: "https://github.com/DavidRN6/Adidas",
    featured: false,
  },
];
