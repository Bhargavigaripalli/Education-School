// Mock Dataset of Academic Courses / Programs
const COURSES_DATA = [
  {
    id: 1,
    title: "Advanced Placement (AP) Calculus BC",
    description: "Master limits, derivatives, integrals, and power series in this rigorous college-level calculus curriculum preparing students for the AP exam.",
    category: "Science & Tech",
    level: "Advanced",
    tuition: 150,
    duration: "16 Weeks",
    hours: "48 Hours",
    rating: 4.9,
    image: "images/courses/calculus.webp",
    instructor: {
      name: "Dr. Evelyn Marcus",
      avatar: "images/faculty/faculty-1.webp"
    }
  },
  {
    id: 2,
    title: "Introduction to Artificial Intelligence & Python",
    description: "Explore the foundations of computer science, machine learning models, and modern Python neural networks through interactive coding labs.",
    category: "Science & Tech",
    level: "Beginner",
    tuition: 99,
    duration: "12 Weeks",
    hours: "36 Hours",
    rating: 4.8,
    image: "images/courses/ai-python.webp",
    instructor: {
      name: "Prof. Alan Vance",
      avatar: "images/faculty/faculty-2.webp"
    }
  },
  {
    id: 3,
    title: "Creative Writing Workshop & Literary Analysis",
    description: "Develop your narrative voice, learn structural storytelling techniques, and write original poetry, essays, and short fiction pieces.",
    category: "Arts & Humanities",
    level: "Intermediate",
    tuition: 49,
    duration: "8 Weeks",
    hours: "24 Hours",
    rating: 4.7,
    image: "images/courses/creative-writing.webp",
    instructor: {
      name: "Sarah Jenkins, MFA",
      avatar: "images/faculty/faculty-3.webp"
    }
  },
  {
    id: 4,
    title: "AP Chemistry & Laboratory Science",
    description: "Dive deep into chemical kinetics, equilibrium, thermodynamics, and molecular geometry with hands-on virtual lab simulations.",
    category: "Science & Tech",
    level: "Advanced",
    tuition: 200,
    duration: "18 Weeks",
    hours: "54 Hours",
    rating: 4.9,
    image: "images/courses/ap-chemistry.webp",
    instructor: {
      name: "Dr. Evelyn Marcus",
      avatar: "images/faculty/faculty-1.webp"
    }
  },
  {
    id: 5,
    title: "Microeconomics & Global Business Strategy",
    description: "Understand market supply/demand, consumer behavior, macroeconomic policies, and financial strategies of international corporations.",
    category: "Business & Management",
    level: "Intermediate",
    tuition: 120,
    duration: "10 Weeks",
    hours: "30 Hours",
    rating: 4.8,
    image: "images/courses/microeconomics.webp",
    instructor: {
      name: "Dean Richard Sterling",
      avatar: "images/faculty/faculty-4.webp"
    }
  },
  {
    id: 6,
    title: "Spanish Language & Cultural Immersion",
    description: "Gain conversational fluency, learn essential Spanish grammar syntax, and explore the rich cultural traditions of Hispanic nations.",
    category: "Language & Culture",
    level: "Beginner",
    tuition: 80,
    duration: "12 Weeks",
    hours: "36 Hours",
    rating: 4.6,
    image: "images/courses/spanish.webp",
    instructor: {
      name: "Maria Ortiz, PhD",
      avatar: "images/faculty/faculty-5.webp"
    }
  },
  {
    id: 7,
    title: "World History: Ancient Foundations to Modern Era",
    description: "Analyze the societal developments, philosophical milestones, revolutions, and treaties that shaped contemporary human civilization.",
    category: "Arts & Humanities",
    level: "Intermediate",
    tuition: 60,
    duration: "12 Weeks",
    hours: "36 Hours",
    rating: 4.8,
    image: "images/courses/world-history.webp",
    instructor: {
      name: "Sarah Jenkins, MFA",
      avatar: "images/faculty/faculty-3.webp"
    }
  },
  {
    id: 8,
    title: "AP Physics: Mechanics & Electromagnetism",
    description: "Unravel the laws of motion, gravitation, wave dynamics, electrical circuits, and magnetism using advanced mathematical models.",
    category: "Science & Tech",
    level: "Advanced",
    tuition: 220,
    duration: "16 Weeks",
    hours: "48 Hours",
    rating: 4.9,
    image: "images/courses/physics.webp",
    instructor: {
      name: "Prof. Alan Vance",
      avatar: "images/faculty/faculty-2.webp"
    }
  },
  {
    id: 9,
    title: "Digital Marketing & Branding Foundations",
    description: "Learn how to build digital brand identities, manage social media strategy, analyze web traffic data, and launch product campaigns.",
    category: "Business & Management",
    level: "Beginner",
    tuition: 75,
    duration: "8 Weeks",
    hours: "24 Hours",
    rating: 4.7,
    image: "images/courses/digital-marketing.webp",
    instructor: {
      name: "Dean Richard Sterling",
      avatar: "images/faculty/faculty-4.webp"
    }
  }
];

// Main rendering & filtering logic
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('courses-container');
  const countDisplay = document.getElementById('results-count');
  
  // Elements for sidebar filters
  const searchFilter = document.getElementById('filter-search');
  const categoryFilter = document.getElementById('filter-category');
  const levelFilter = document.getElementById('filter-level');
  const priceFilter = document.getElementById('filter-price');
  const priceLabel = document.getElementById('price-val');
  
  if (!container) return; // Exit if not on courses page

  // 1. Check URL Parameters for Search/Find triggers
  const getUrlParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || '',
      level: params.get('level') || '',
      search: params.get('search') || '',
      price: params.get('price') || ''
    };
  };

  const initFilters = () => {
    const urlParams = getUrlParams();
    
    if (urlParams.search && searchFilter) searchFilter.value = urlParams.search;
    if (urlParams.category && categoryFilter) categoryFilter.value = urlParams.category;
    if (urlParams.level && levelFilter) levelFilter.value = urlParams.level;
    if (urlParams.price && priceFilter) {
      priceFilter.value = urlParams.price;
      if (priceLabel) priceLabel.textContent = `$${urlParams.price}`;
    }
    
    filterAndRenderCourses();
  };

  // 2. Filter logic
  const filterAndRenderCourses = () => {
    const keyword = searchFilter ? searchFilter.value.toLowerCase().trim() : '';
    const category = categoryFilter ? categoryFilter.value : '';
    const level = levelFilter ? levelFilter.value : '';
    const maxPrice = priceFilter ? parseFloat(priceFilter.value) : Infinity;

    const filtered = COURSES_DATA.filter(course => {
      const matchesKeyword = course.title.toLowerCase().includes(keyword) || 
                             course.description.toLowerCase().includes(keyword) ||
                             course.instructor.name.toLowerCase().includes(keyword);
      const matchesCategory = category === '' || course.category === category;
      const matchesLevel = level === '' || course.level === level;
      const matchesPrice = isNaN(maxPrice) || course.tuition <= maxPrice;

      return matchesKeyword && matchesCategory && matchesLevel && matchesPrice;
    });

    renderCourses(filtered);
  };

  // 3. Render Cards
  const renderCourses = (courses) => {
    container.innerHTML = '';
    
    if (countDisplay) {
      countDisplay.textContent = `${courses.length} course${courses.length !== 1 ? 's' : ''} available`;
    }

    if (courses.length === 0) {
      container.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1;">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <h3>No Courses Found</h3>
          <p>Try resetting the filters or modifying your search terms.</p>
        </div>
      `;
      return;
    }

    courses.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-card reveal reveal-up active';
      card.innerHTML = `
        <div class="course-img-wrapper">
          <div class="course-badge">${course.level}</div>
          <div class="course-price-badge">$${course.tuition}</div>
          <img class="course-img" src="${course.image}" alt="${course.title}" loading="lazy">
        </div>
        <div class="course-content">
          <div class="course-meta">
            <span>
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2v-4h2v4zm0-6h-2V7h2v2z"/></svg>
              ${course.category}
            </span>
            <span>
              <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              ${course.duration}
            </span>
          </div>
          <h3 class="course-title">${course.title}</h3>
          <p class="course-desc">${course.description}</p>
          <div class="course-footer">
            <div class="course-instructor">
              <img class="instructor-avatar" src="${course.instructor.avatar}" alt="${course.instructor.name}">
              <span class="instructor-name">${course.instructor.name}</span>
            </div>
            <button class="btn btn-outline btn-sm btn-shimmer" onclick="alert('Class enrollment simulator: ${course.title} has been added to your profile!')">Enroll</button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  };

  // 4. Attach Event Listeners
  if (searchFilter) searchFilter.addEventListener('input', filterAndRenderCourses);
  if (categoryFilter) categoryFilter.addEventListener('change', filterAndRenderCourses);
  if (levelFilter) levelFilter.addEventListener('change', filterAndRenderCourses);
  if (priceFilter) {
    priceFilter.addEventListener('input', (e) => {
      if (priceLabel) priceLabel.textContent = `$${e.target.value}`;
      filterAndRenderCourses();
    });
  }

  // Initialize
  initFilters();
});
