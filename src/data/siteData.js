
export const profile = {
  name: 'Saqib Javaid',
  firstName: 'Saqib',
  lastName: 'Javaid',
  role: 'Frontend Developer',
  location: 'Karachi, Pakistan',
  intro:
    'I build responsive, interactive websites with React, and I care about how they feel as much as how they look.',
  image: '/profile.webp', // photo lives in public/profile.webp (initials show if it is missing)
  github: 'https://github.com/Saqibcoder99',
  linkedin: 'https://linkedin.com/in/saqib-javaid-a42301381',
  portfolio: 'https://saqibjavaid.vercel.app',
  whatsapp: 'https://wa.me/923343513503'
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
]

export const about = {
  title: 'Curious about how the web works, and how to make it feel good.',
  story: [
    "I'm Saqib, a frontend developer from Karachi. My favourite moment in this work is when a layout I pictured in my head finally works on a real screen, at every width.",
    "I started with HTML and CSS, then moved into JavaScript and React through hands-on training at SMIT Web & App Development. Alongside that, I'm learning the fundamentals behind the web in my BS Computer Science degree."
  ],
  facts: [
    { title: 'University', text: 'BS Computer Science, first semester', icon: 'GraduationCap' },
    { title: 'Training', text: 'SMIT Web & App Development', icon: 'BookOpen' },
    { title: 'Based in', text: 'Karachi, Pakistan', icon: 'MapPin' },
    { title: 'What drives me', text: 'Responsive, interactive websites that feel smooth on any device', icon: 'Sparkles' }
  ]
}

export const skills = [
  { name: 'HTML5', icon: 'FileCode2', text: 'Semantic, accessible page structure.' },
  { name: 'CSS3', icon: 'Palette', text: 'Layouts, responsive design and animation.' },
  { name: 'JavaScript', icon: 'Braces', text: 'Interactivity and logic in the browser.' },
  { name: 'Bootstrap', icon: 'LayoutGrid', text: 'Fast, consistent responsive layouts.' },
  { name: 'React.js', icon: 'Atom', text: 'Reusable components and dynamic interfaces.' },
  { name: 'GitHub', icon: 'Github', text: 'Version control and sharing my code.' }
]

export const projects = [
  {
    title: 'Facebook Clone',
    description: 'A responsive social media platform built with React and Firebase, featuring user authentication, personalized dashboards and interactive post creation.',
    image: '/fb.webp',
    tech: ['React.js', 'CSS3', 'Firebase', 'JavaScript'],
    liveUrl: 'https://facebook-six-wine.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/Facebook'
  },
  {
    title: 'React Image Gallery',
    description: 'A responsive image gallery built with React, featuring an interactive image browsing experience and a clean, user-friendly interface.',
    image: '/gallery.webp',
    tech: ['JavaScript', 'React.js', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://react-image-gallery-steel.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/React-Project/tree/main/React%20Image%20Gallery'
  },
  {
    title: 'Car Rental Website',
    description: 'A modern, responsive car rental platform built with React, featuring car listings, location selection, search functionality and an interactive booking experience.',
    image: '/car.webp',
    tech: ['React.js', 'CSS3', 'JavaScript'],
    liveUrl: 'https://react-project-4z1x.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/React-Project/tree/main/Car%20Rental%20using%20react'
  },
  {
    title: 'Advice App',
    description: 'A simple advice application built with React, designed to display random advice through a clean and interactive user interface.',
    image: '/advice.webp',
    tech: [ 'Tailwind CSS', 'JavaScript', 'React.js'],
    liveUrl: 'https://react-advice-app-dun.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/React-Project/tree/main/Advice%20App'
  },
  {
    title: 'Task Management',
    description: 'A responsive task management application that allows users to add, edit, delete, and organize daily tasks through a clean and user-friendly interface.',
    image: '/todo.webp',
    tech: [ 'CSS3', 'JavaScript', 'React.js'],
    liveUrl: 'https://react-todo-list-six-ivory.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/React-Project/tree/main/Todo%20Project'
  },
  {
    title: 'Restaurant Food Menu',
    description: 'A responsive food menu built with HTML, CSS and JavaScript, featuring recipe search, category filtering and dynamic data from the DummyJSON API.',
    image: '/food.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript','REST API'],
    liveUrl: 'https://facebook-six-wine.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/Food-Menu'
  },
  {
    title: 'E-commerce Products',
    description: 'A modern e-commerce web application featuring product browsing, interactive shopping functionality, and a clean, user-friendly interface.',
    image: '/store.png',
    tech: ['HTML5', 'CSS3', 'JavaScript','REST API'],
    liveUrl: 'https://e-commerce-store-opal-one.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/E-commerce-Store'
  },
  {
    title: 'Interactive Quiz App',
    description: 'An interactive online quiz system with multiple-choice questions, automatic score calculation, and a clean, responsive interface.',
    image: '/quiz.webp',
    tech: ['JavaScript', 'CSS3', 'HTML5'],
    liveUrl: 'https://quiz-app-eta-green-68.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/Quiz-App'
  },
  {
    title: 'Calculator',
    description: 'A responsive calculator application that performs basic arithmetic operations with a clean interface and smooth user interaction. ',
    image: '/cal.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://calculator-mu-neon.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/Calculator'
  },
  {
    title: 'Student ID Card Generator',
    description: 'An interactive Student Card Generator that allows users to create customized student ID cards by entering their personal and academic details. ',
    image: '/card.png',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://smit-studend-card-generator.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99/SMIT-studend-card-generator'
  },
  {
    title: 'QR Code Generator',
    description: 'A responsive QR Code Generator that instantly converts text or URLs into scannable QR codes through a simple and user-friendly interface.',
    image: '/image.webp',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://qr-code-generator-one-kohl.vercel.app/',
    githubUrl: 'https://github.com/Saqibcoder99'
  }

]
