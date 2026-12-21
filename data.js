// =====================================================================
// EASY EDIT FILE: Change any text, email, or link below to update your site.
// After saving this file, refresh your browser to see your changes.
// =====================================================================

export const siteData = {
  // Basic details used in the header, browser tab, and footer
  name: "Nutan Singh",
  initials: "NS",
  pageTitle: "Nutan Singh — Independent Web Developer",
  pageDescription:
    "Personal portfolio of Nutan Singh, an independent developer with a 17-year teaching background building modern web apps with Next.js, Supabase, Vercel, React, and AI app builders.",

  // Navigation menu links at the top of the page
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  // 1. HERO SECTION (top of the page)
  hero: {
    badge: "Independent Developer · Available for Projects",
    greeting: "Hi, I'm",
    name: "Nutan Singh",
    // One short line about what you build
    tagline:
      "I design, build, and deploy clean, useful web apps using Next.js, Supabase, Vercel, React, and AI app builders.",
    primaryButton: {
      label: "View Projects",
      href: "#projects",
    },
    secondaryButton: {
      label: "Contact Me",
      href: "#contact",
    },
    // Small trust strip shown under the buttons
    quickInfo: [
      "17 Years in Teaching",
      "Full-Stack Web Apps",
      "Fast, Clean Deployment",
    ],
  },

  // 2. ABOUT SECTION
  about: {
    label: "About Me",
    heading: "From the classroom to shipping real web apps",
    // Short, friendly paragraphs — add or remove lines as you like
    paragraphs: [
      "I'm Nutan Singh, an independent developer who loves turning everyday ideas into simple, reliable web applications.",
      "Before stepping into software, I spent 17 years as a teacher. That experience taught me how to explain complex things clearly, listen carefully to what people actually need, and build things that are genuinely easy to use.",
      "Today, I combine React, Next.js, Supabase, Vercel, and modern AI app builders to go from a rough sketch to a live, deployed product quickly and thoughtfully.",
    ],
    // Three small highlight cards beside the story
    highlights: [
      {
        value: "17+",
        label: "Years Teaching",
        detail: "Clarity, patience, and user-first thinking",
      },
      {
        value: "5+",
        label: "Web Apps Built",
        detail: "Practical tools designed for real people",
      },
      {
        value: "End-to-End",
        label: "Build & Deploy",
        detail: "From idea to live link on Vercel",
      },
    ],
  },

  // 3. SKILLS SECTION
  // Choose icon names from: "nextjs", "react", "supabase", "vercel", "ai", "tailwind", "javascript", "git", "web"
  skills: {
    label: "Skills & Tools",
    heading: "What I build with",
    subtitle: "A focused stack for building fast, modern, and maintainable web apps.",
    items: [
      { name: "Next.js", icon: "nextjs", note: "App Router & SSR" },
      { name: "React", icon: "react", note: "Interactive UI" },
      { name: "Supabase", icon: "supabase", note: "Auth & Database" },
      { name: "Vercel", icon: "vercel", note: "Instant Hosting" },
      { name: "AI App Builders", icon: "ai", note: "Rapid Prototyping" },
      { name: "Tailwind CSS", icon: "tailwind", note: "Responsive Design" },
      { name: "JavaScript", icon: "javascript", note: "Modern ES6+" },
      { name: "Git & GitHub", icon: "git", note: "Version Control" },
    ],
  },

  // 4. PROJECTS SECTION
  // Replace the "#" links below with your real live site and GitHub repo URLs.
  // Choose icon names from: "palette", "newspaper", "file", "type", "activity"
  projects: {
    label: "Selected Work",
    heading: "Projects I've built",
    subtitle:
      "A mix of galleries, content apps, and handy everyday tools — built to be clean, fast, and easy to use.",
    liveButtonLabel: "Live",
    githubButtonLabel: "GitHub",
    items: [
      {
        title: "Renuka's Art Collection",
        description:
          "A warm online art gallery showcasing original artworks with clean browsing and easy curation.",
        tags: ["Next.js", "Tailwind CSS", "Vercel"],
        icon: "palette",
        // Soft pink + gold theme for the project card banner (colors live in app/globals.css)
        accent: "banner-pink-gold-1",
        iconColor: "text-primary",
        liveUrl: "https://renuka-3hux.vercel.app",
        githubUrl: "https://github.com/isht122/mishty",
      },
      {
        title: "Mistake Tracker",
        description:
          "Write down your mistakes by subject, then review them again after days or months, until you stop repeating them.",
        tags: ["Next.js", "Tailwind CSS", "Vercel"],
        icon: "notebook",
        // Soft pink + gold theme for the project card banner (colors live in app/globals.css)
        accent: "banner-pink-gold-2",
        iconColor: "text-secondary",
        liveUrl: "https://mistake-tracker-gold.vercel.app",
        githubUrl: "https://github.com/isht122/mistake-tracker",
      },
      {
        title: "News Adda",
        description:
          "A React news app that shows live headlines in seven categories, with each story as a card with a picture, headline, summary and source. Watch the demo video to see it working.",
        tags: ["React", "JavaScript", "News API"],
        icon: "newspaper",
        accent: "banner-pink-gold-3",
        iconColor: "text-primary",
        liveUrl: "https://www.youtube.com/watch?v=Xf-WFe6BliQ",
        githubUrl: "https://github.com/isht122/newsapp",
      },
      {
        title: "Resume Builder",
        description:
          "A simple guided builder to craft clean, ATS-friendly resumes and export them in minutes.",
        tags: ["Next.js", "React", "AI Builders"],
        icon: "file",
        accent: "banner-pink-gold-4",
        iconColor: "text-secondary",
        liveUrl: "https://resume-sepia-theta.vercel.app",
        githubUrl: "https://github.com/isht122/resume",
      },
      {
        title: "iNotebook",
        description:
          "A full-stack notes app where users sign up, log in, and keep their own private notes safely stored in the cloud.",
        tags: ["React", "Node.js", "Express", "MongoDB Atlas"],
        icon: "notebook",
        // Soft pink + gold theme for the project card banner (colors live in app/globals.css)
        accent: "banner-pink-gold-5",
        iconColor: "text-primary",
        liveUrl: "https://inotebook-two-wine.vercel.app",
        githubUrl: "https://github.com/isht122/inotebook",
      },
      {
        title: "Text Counter",
        description: "A simple tool that counts words and characters as you type, changes letter case, and lets you upload a text file to analyze.",
        tags: ["React", "Tailwind CSS", "Vercel"],
        icon: "type",
        accent: "banner-pink-gold-6",
        iconColor: "text-secondary",
        liveUrl: "https://isht122.github.io/Text-Counter",
        githubUrl: "https://github.com/isht122/Text-Counter",
      },
      {
  title: "Step Counter",
  description:
    "A mobile app that counts your steps all day and shows the distance walked and calories burned. Set a daily step goal, reset anytime, and see your last 7 days of history.",
  tags: ["Expo", "React Native", "JavaScript"],
  icon: "footprints",
  // Soft color theme for the project card banner
  accent: "from-pink-500/20 via-rose-400/15 to-amber-400/20 dark:from-pink-500/25 dark:via-rose-400/10 dark:to-amber-400/20",
  iconColor: "text-pink-600 dark:text-pink-300",
  githubUrl: "https://github.com/isht122/StepCounter",
},

    ],
  },

  // 5. CONTACT SECTION

  contact: {
    label: "Get In Touch",
    heading: "Let's build something useful together",
    message:
      "Have a web app idea, need a clean site deployed, or just want to say hello? Reach out anytime — I'd love to hear from you.",
    email: "nutansingh603@gmail.com",
    phone: "+91 9411450708",
    phoneLink: "tel:+919411450708",
    phoneLabel: "Call Me",
    whatsappLink: "https://wa.me/919411450708",
    whatsappLabel: "Chat on WhatsApp",
    githubUrl: "https://github.com/isht122",
    githubLabel: "Visit my GitHub",
    copyLabel: "Copy Email",
    copiedLabel: "Email Copied!",
  },

  // 6. FOOTER
  footer: {
    text: "Built with Next.js, Tailwind CSS, and Framer Motion.",
    copyrightName: "Nutan Singh",
    backToTopLabel: "Back to top",
  },
};
