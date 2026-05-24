export interface Project {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  tags: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "FreshCart — E-Commerce Store",
    description:
      "A full-featured online store with wishlist, cart, all orders, profile management, and multiple payment options (cash & visa).",
    icon: "🛒",
    color: "#FFF3CD",
    tags: ["React", "Tailwind", "Next.js", "E-Commerce"],
    link: "https://fresh-cart-theta-blond.vercel.app/",
  },
  {
    id: 2,
    title: "NutriPlan — Calorie Tracker",
    description:
      "Track daily calories by adding recipes or scanning barcodes. Weekly Overview lets you review your meals and stay consistent every day.",
    icon: "🥗",
    color: "#D1FAE5",
    tags: ["React", "Barcode API", "Health"],
    link: "https://nutri-plan-food-9gko9ixm0-mazens-projects-2f559547.vercel.app/",
  },
  {
    id: 3,
    title: "SocialHub — Social Platform",
    description:
      "A Facebook-like social network. Create, edit & delete posts. Manage your profile, settings, and update your password all in one place.",
    icon: "💬",
    color: "#DBEAFE",
    tags: ["React", "Social", "CRUD"],
    link: "https://socail-two.vercel.app/login",
  },
  {
    id: 4,
    title: "Adasa World — Photography Blog",
    description:
      "A clean minimal blog dedicated to the art of photography, showcasing stunning visuals and stories behind the lens.",
    icon: "📸",
    color: "#EDE9FE",
    tags: ["Blog", "HTML/CSS", "Minimal"],
    link: "https://adasa-world.vercel.app/",
  },
  {
    id: 5,
    title: "ContactHub — Contact Manager",
    description:
      "A full CRUD contact system. Add, edit, and organize contacts with favorites and emergency categories for quick access anytime.",
    icon: "📇",
    color: "#CCFBF1",
    tags: ["JavaScript", "CRUD", "LocalStorage"],
    link: "https://contact-hub-smart-contact-manager.vercel.app/",
  },
  {
    id: 6,
    title: "What's For Dinner? — Random Meal",
    description:
      "Can't decide what to eat? Let the app randomly pick your next dinner for you. Simple, fun, and surprisingly useful!",
    icon: "🍽️",
    color: "#FCE7F3",
    tags: ["JavaScript", "Meal API", "Fun"],
    link: "https://what-s-for-dinner-plum.vercel.app/",
  },
  {
    id: 7,
    title: "UI Game — Interactive Experience",
    description:
      "A fun browser-based UI game built with pure JavaScript, showcasing interactive design and smooth gameplay mechanics.",
    icon: "🎮",
    color: "#FEF3C7",
    tags: ["JavaScript", "Game", "UI/UX"],
    link: "https://assingment-6-plus-hsh2zyugp-mazens-projects-2f559547.vercel.app/",
  },
  {
    id: 8,
    title: "HTML & CSS — Static Design",
    description:
      "A clean responsive static web design built with pure HTML and CSS, demonstrating strong fundamentals in layout and styling.",
    icon: "🌐",
    color: "#E0E7FF",
    tags: ["HTML", "CSS", "Responsive"],
    link: "https://assignment-route-three.vercel.app/",
  },
  {
    id: 9,
    title: "Simple Portfolio — HTML/CSS/JS",
    description:
      "My first portfolio website built with vanilla HTML, CSS, and JavaScript. Clean, fast, and responsive — where it all started.",
    icon: "🗂️",
    color: "#FFF9C4",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://mazenismeal.github.io/Portfolio/",
  },
  {
    id: 10,
    title: "QuizMaster — Quiz App",
    description:
      "A dynamic quiz app with multiple questions, score tracking, and instant feedback. Test your knowledge and challenge yourself!",
    icon: "❓",
    color: "#FEE2E2",
    tags: ["JavaScript", "Quiz", "Interactive"],
    link: "https://mazenismeal.github.io/QuizMaster/",
  },
];
