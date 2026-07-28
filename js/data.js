// Mock Database for Stackly Academy

const AGENTS = [
  {
    id: 1,
    name: "Dr. Evelyn Marcus",
    designation: "Dean of STEM Division",
    experience: "14 Years",
    sold: 1240, // Students Mentored
    rating: 4.95,
    image: "images/faculty/faculty-1_11zon.webp",
    phone: "+1 (555) 019-2831",
    email: "evelyn@stackly.edu"
  },
  {
    id: 2,
    name: "Prof. Alan Vance",
    designation: "Director of AI Labs",
    experience: "9 Years",
    sold: 840,
    rating: 4.8,
    image: "images/faculty/faculty-2_11zon.webp",
    phone: "+1 (555) 019-2832",
    email: "alan@stackly.edu"
  },
  {
    id: 3,
    name: "Sarah Jenkins, MFA",
    designation: "Director of Humanities",
    experience: "16 Years",
    sold: 1980,
    rating: 4.9,
    image: "images/faculty/faculty-3_11zon.webp",
    phone: "+1 (555) 019-2833",
    email: "sarah@stackly.edu"
  },
  {
    id: 4,
    name: "Dean Richard Sterling",
    designation: "Dean of Admissions",
    experience: "18 Years",
    sold: 620,
    rating: 4.75,
    image: "images/faculty/faculty-4_11zon.webp",
    phone: "+1 (555) 019-2834",
    email: "richard@stackly.edu"
  }
];

const PROPERTIES = [
  {
    id: 1,
    title: "Advanced Placement (AP) Calculus BC",
    type: "Science & Tech",
    price: "$150.00",
    priceRaw: 150,
    city: "STEM Div", // Subject area/Department
    address: "Focus: Limits, Integrals & Series (All Grades)",
    beds: 5, // Rating stars
    baths: 245, // Review count / Students
    area: 48, // Credit hours
    parking: 1, // 1 for AP Certified, 2 for Elective
    image: "images/courses/calculus_11zon.webp",
    description: "A rigorous college-level calculus course covering limits, derivatives, integrals, and power series. Prepare for the College Board AP exam with comprehensive practice sheets, laboratory exercises, and personalized counselor guidance.",
    featured: true,
    amenities: ["College Board Approved", "Interactive Physics Labs", "Weekly Office Hours", "Pre-Calculus Prereq", "AP Exam Prep", "Digital Textbook Provided"],
    agentId: 1
  },
  {
    id: 2,
    title: "Intro to Artificial Intelligence & Python",
    type: "Science & Tech",
    price: "$99.00",
    priceRaw: 99,
    city: "STEM Div",
    address: "Focus: Neural Networks (Grades 10-12)",
    beds: 4,
    baths: 180,
    area: 36,
    parking: 2,
    image: "images/courses/ai-python_11zon.webp",
    description: "Explore the foundations of computer science, machine learning models, and modern Python neural networks through interactive coding labs and research guidelines.",
    featured: true,
    amenities: ["Python Labs Included", "Machine Learning Intro", "Weekly Coding Projects", "Accredited Syllabus", "No Prereqs Required", "Frictionless Signin"],
    agentId: 2
  },
  {
    id: 3,
    title: "Creative Writing Workshop",
    type: "Arts & Humanities",
    price: "$49.00",
    priceRaw: 49,
    city: "Arts Div",
    address: "Focus: Short Stories, Poetry & Essays (All Grades)",
    beds: 5,
    baths: 312,
    area: 24,
    parking: 2,
    image: "images/courses/creative-writing_11zon.webp",
    description: "Develop your narrative voice, learn structural storytelling techniques, and write original poetry, essays, and short fiction pieces under MFA mentoring guidance.",
    featured: true,
    amenities: ["Peer Workshops", "MFA Mentor Feedback", "Portfolio Development", "Creative Journal Publish", "Accredited Curriculum", "Flexible Scheduling"],
    agentId: 3
  },
  {
    id: 4,
    title: "AP Chemistry & Laboratory Science",
    type: "Science & Tech",
    price: "$200.00",
    priceRaw: 200,
    city: "STEM Div",
    address: "Focus: Kinetics, Equilibrium & Labs (Grades 11-12)",
    beds: 4,
    baths: 198,
    area: 54,
    parking: 1,
    image: "images/courses/ap-chemistry_11zon.webp",
    description: "Dive deep into chemical kinetics, equilibrium, thermodynamics, and molecular geometry with hands-on virtual lab simulations under Dr. Marcus.",
    featured: false,
    amenities: ["College Board Approved", "Virtual Lab Workbench", "AP Exam Review Books", "Chemistry Prereqs", "Study Guides Included", "Weekly Quizzes"],
    agentId: 1
  },
  {
    id: 5,
    title: "Microeconomics & Global Business Strategy",
    type: "Business & Management",
    price: "$120.00",
    priceRaw: 120,
    city: "Business Div",
    address: "Focus: Supply/Demand, Policy & Finance (Grades 11-12)",
    beds: 5,
    baths: 165,
    area: 30,
    parking: 1,
    image: "images/courses/microeconomics_11zon.webp",
    description: "Understand market supply/demand, consumer behavior, macroeconomic policies, and financial strategies of international corporations under Dean Sterling.",
    featured: true,
    amenities: ["Corporate Case Studies", "Market Analysis Tools", "Admissions Support", "Accredited Credits", "No Prereqs Required", "Interactive Quizzes"],
    agentId: 4
  },
  {
    id: 6,
    title: "Spanish Language & Cultural Immersion",
    type: "Language & Culture",
    price: "$80.00",
    priceRaw: 80,
    city: "Language Div",
    address: "Focus: Grammar, Conversation & Culture (All Grades)",
    beds: 5,
    baths: 94,
    area: 36,
    parking: 2,
    image: "images/courses/spanish_11zon.webp",
    description: "Gain conversational fluency, learn essential Spanish grammar syntax, and explore the rich cultural traditions of Hispanic nations with immersive media.",
    featured: false,
    amenities: ["Fluent Conversation Labs", "Cultural Study Groups", "No Prereqs Required", "Accredited Syllabus", "Frictionless Signin", "Audio Material Included"],
    agentId: 2
  },
  {
    id: 7,
    title: "World History: Ancient Foundations to Modern Era",
    type: "Arts & Humanities",
    price: "$60.00",
    priceRaw: 60,
    city: "Arts Div",
    address: "Focus: Civilizations, Treaties & Revolutions (Grades 9-12)",
    beds: 4,
    baths: 154,
    area: 36,
    parking: 1,
    image: "images/courses/world-history_11zon.webp",
    description: "Analyze the societal developments, philosophical milestones, revolutions, and treaties that shaped contemporary human civilization.",
    featured: false,
    amenities: ["Historical Text Library", "Interactive Timeline Tool", "Essay Writing Prep", "Accredited Credits", "Weekly Office Hours", "No Prereqs Required"],
    agentId: 3
  },
  {
    id: 8,
    title: "AP Physics: Mechanics & Electromagnetism",
    type: "Science & Tech",
    price: "$220.00",
    priceRaw: 220,
    city: "STEM Div",
    address: "Focus: Motion, Gravity & Electrical Circuits (Grades 11-12)",
    beds: 5,
    baths: 88,
    area: 48,
    parking: 1,
    image: "images/courses/physics_11zon.webp",
    description: "Unravel the laws of motion, gravitation, wave dynamics, electrical circuits, and magnetism using advanced mathematical models under Prof. Vance.",
    featured: false,
    amenities: ["College Board Approved", "Calculus Corequisite", "Virtual Physics Lab", "AP Exam Review Books", "Weekly Tutoring Rooms", "Study Guides Included"],
    agentId: 2
  },
  {
    id: 9,
    title: "Digital Marketing & Branding Foundations",
    type: "Business & Management",
    price: "$75.00",
    priceRaw: 75,
    city: "Business Div",
    address: "Focus: Brand Strategy & Social Media Campaigns (All Grades)",
    beds: 5,
    baths: 120,
    area: 24,
    parking: 2,
    image: "images/courses/digital-marketing_11zon.webp",
    description: "Learn how to build digital brand identities, manage social media strategy, analyze web traffic data, and launch product campaigns under Dean Sterling.",
    featured: false,
    amenities: ["Live Ad Campaigns", "Social Media Toolkits", "No Prereqs Required", "Accredited Credits", "Interactive Workshops", "Study Material Provided"],
    agentId: 4
  }
];

const BLOGS = [
  {
    id: 1,
    title: "Virtual Labs: Expanding STEM Interactive Simulations",
    category: "STEM Science",
    date: "July 12, 2026",
    summary: "Understand how virtual physics and chemistry simulation software aids advanced student research calculations.",
    image: "images/courses/ap-chemistry_11zon.webp",
    author: "Dr. Evelyn Marcus"
  },
  {
    id: 2,
    title: "How to Excel in Advanced Placement Math Examinations",
    category: "Academic Prep",
    date: "June 28, 2026",
    summary: "We share top textbook strategies and mock calendar preparation tips from our deans.",
    image: "images/courses/calculus_11zon.webp",
    author: "Dean Richard Sterling"
  },
  {
    id: 3,
    title: "Writing Standout College Admissions Application Essays",
    category: "Admissions Tips",
    date: "May 15, 2026",
    summary: "Discover what Ivy League admissions committees look for, from personal narratives to community leadership.",
    image: "images/courses/creative-writing_11zon.webp",
    author: "Sarah Jenkins, MFA"
  },
  {
    id: 4,
    title: "The Future of Python Programming in Scholastic Systems",
    category: "Tech Education",
    date: "April 20, 2026",
    summary: "Learn how early programming classes set student foundation pathways for data science and AI research.",
    image: "images/courses/ai-python_11zon.webp",
    author: "Prof. Alan Vance"
  }
];

// Helper Functions for Wishlist & Compare
const getWishlist = () => {
  return JSON.parse(localStorage.getItem('stackly_wishlist') || '[]');
};

const toggleWishlist = (id) => {
  let list = getWishlist();
  const index = list.indexOf(id);
  if (index === -1) {
    list.push(id);
  } else {
    list.splice(index, 1);
  }
  localStorage.setItem('stackly_wishlist', JSON.stringify(list));
  return list.includes(id);
};

const getCompareList = () => {
  return JSON.parse(localStorage.getItem('stackly_compare') || '[]');
};

const toggleCompareList = (id) => {
  let list = getCompareList();
  const index = list.indexOf(id);
  if (index === -1) {
    if (list.length >= 4) {
      alert("You can compare up to 4 courses at a time.");
      return false;
    }
    list.push(id);
  } else {
    list.splice(index, 1);
  }
  localStorage.setItem('stackly_compare', JSON.stringify(list));
  return list.includes(id);
};

// Global Routing Helper to satisfy button destination requirements
const setupGlobalRouting = () => {
  document.addEventListener('click', (e) => {
    // Intercept clicks on links/buttons
    const target = e.target.closest('a, button');
    if (!target) return;
    
    // Bypass global intercept for submit buttons and auth forms (unless on homepage/about/courses and matching redirect terms)
    const isHomepage = document.getElementById('hero-section') !== null;
    const isAboutpage = window.location.pathname.includes('about.html') || document.title.includes('About');
    const isCoursepage = window.location.pathname.includes('products.html') || document.title.includes('Catalog') || document.title.includes('Course');
    const text = target.innerText ? target.innerText.trim().toLowerCase() : '';
    const href = target.getAttribute('href');

    // Homepage specific redirection logic for requested buttons
    if (isHomepage) {
      const homeRedirectTerms = [
        'search courses',
        'view details',
        'view all courses',
        'consult advisor',
        'readmore',
        'read more',
        'apply for admission',
        'create free account',
        'explore courses'
      ];
      
      if (homeRedirectTerms.some(term => text.includes(term))) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
        return;
      }
    }

    // About page specific redirection logic for requested buttons
    if (isAboutpage) {
      const aboutRedirectTerms = [
        'create free account',
        'explore courses'
      ];
      
      if (aboutRedirectTerms.some(term => text.includes(term))) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
        return;
      }
    }

    // Course catalog page specific redirection logic for requested buttons
    if (isCoursepage) {
      const courseRedirectTerms = [
        'create free account',
        'explore courses',
        'view details'
      ];
      
      if (courseRedirectTerms.some(term => text.includes(term))) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
        return;
      }
    }

    // Blog page specific redirection logic for requested buttons
    const isBlogpage = window.location.pathname.includes('blog.html') || document.title.includes('Blog');
    if (isBlogpage) {
      const blogRedirectTerms = [
        'create free account',
        'explore courses'
      ];
      
      if (blogRedirectTerms.some(term => text.includes(term))) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
        return;
      }
    }

    // Contact page specific redirection logic for requested buttons
    const isContactpage = window.location.pathname.includes('contact.html') || document.title.includes('Contact');
    if (isContactpage) {
      const contactRedirectTerms = [
        'create free account',
        'explore courses'
      ];
      
      if (contactRedirectTerms.some(term => text.includes(term))) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
        return;
      }
    }

    if (target.type === 'submit' || target.closest('.auth-form') || target.classList.contains('auth-btn')) {
      return;
    }

    // Bypass global intercept for dashboard tab switching buttons
    if (target.hasAttribute('data-tab')) {
      return;
    }

    // Allow core page navbar & footer links to route normally
    if (href && ['index.html', 'about.html', 'products.html', 'blog.html', 'contact.html', 'user-dashboard.html', 'admin-dashboard.html'].includes(href)) {
      return;
    }

    // Redirect remaining footer links (socials, categories, legal) to 404.html
    if (target.closest('footer') && target.tagName.toLowerCase() === 'a') {
      e.preventDefault();
      window.location.href = '404.html';
      return;
    }

    // "Get Started" -> create-account.html
    if (text === 'get started' || text === 'register') {
      e.preventDefault();
      window.location.href = 'create-account.html';
      return;
    }
    
    // "Login" -> login.html
    if (text === 'login') {
      e.preventDefault();
      window.location.href = 'login.html';
      return;
    }
    
    // "Logout" -> login.html
    if (text === 'logout') {
      e.preventDefault();
      window.location.href = 'login.html';
      return;
    }
    
    // "Back to Home" -> index.html
    if (text === 'back to home') {
      e.preventDefault();
      window.location.href = 'index.html';
      return;
    }
    
    // Check if the element has explicit redirections in code or matches the 404 block-list:
    const blockList = ['view details', 'consult advisor', 'read more', 'explore', 'learn more', 'search', 'schedule consult', 'enroll'];
    if (blockList.some(term => text.includes(term))) {
      e.preventDefault();
      // If it's a view details link, let the href handle it or fall back
      if (href && (href.startsWith('product-details.html') || href.startsWith('about.html') || href.startsWith('contact.html') || href.startsWith('user-dashboard.html'))) {
        window.location.href = href;
      } else {
        window.location.href = '404.html';
      }
      return;
    }
    
    // If it's a 404 placeholder href
    if (href === '404.html') {
      e.preventDefault();
      window.location.href = '404.html';
    }
  });
};
