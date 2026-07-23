<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { globalState } from '../state.js';

const props = defineProps({
  isOpen: Boolean
});

const emit = defineEmits(['close', 'change-page']);

// Textes du menu (Bilingue)
const t = computed(() => {
  const isEn = globalState.lang === 'en';
  return {
    home: isEn ? 'Home' : 'Accueil',
    projects: isEn ? 'Projects' : 'Projets',
    skills: isEn ? 'Skills' : 'Compétences',
    experience: isEn ? 'Experience' : 'Expérience',
    education: isEn ? 'Education' : 'Formation',
    contact: isEn ? 'Contact' : 'Contact'
  };
});

// Navigation items with icons
const navItems = [
  { id: 'Home', label: computed(() => t.value.home), icon: 'home' },
  { id: 'Projects', label: computed(() => t.value.projects), icon: 'folder' },
  { id: 'Skills', label: computed(() => t.value.skills), icon: 'code' },
  { id: 'Experience', label: computed(() => t.value.experience), icon: 'briefcase' },
  { id: 'Certifications', label: computed(() => t.value.education), icon: 'graduation-cap' },
  { id: 'Contact', label: computed(() => t.value.contact), icon: 'envelope' }
];

// Active section for scroll spy
const activeSection = ref('Home');

// Icons SVG
const icons = {
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9,22 9,12 15,12 15,22"/>
  </svg>`,
  folder: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>`,
  code: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="16,18 22,12 16,6"/>
    <polyline points="8,6 2,12 8,18"/>
  </svg>`,
  briefcase: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/>
    <path d="M12 2v5"/>
    <path d="M8 21h8"/>
    <path d="M8 21v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>`,
  'graduation-cap': `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21.42 10.24l-1.33-2.66a2.3 2.3 0 0 0-2.2-1.42H6.1a2.3 2.3 0 0 0-2.2 1.42L2.58 10.24"/>
    <path d="M12 14.5v6.5"/>
    <path d="M12 21a4 4 0 0 1-4-4h8a4 4 0 0 1-4 4z"/>
    <path d="M19 16.5a1.5 1.5 0 0 0-3 0"/>
  </svg>`,
  envelope: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`
};

// Scroll spy logic
const handleScroll = () => {
  const sections = document.querySelectorAll('section[id]');
  let current = 'Home';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollPosition = window.scrollY + 100;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  activeSection.value = current;
};

// Navigation function
const navigate = (page) => {
  emit('change-page', page);
  activeSection.value = page;
  if (window.innerWidth <= 900) emit('close');
  window.scrollTo(0, 0);
};

// Set up scroll listener
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  // Initial check
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <nav class="sidebar-menu" :class="{ active: isOpen }">
    <!-- Title with favicon -->
    <div class="sidebar-header">
      <div class="site-title">
        <img src="/favicon.png" alt="Favicon" class="favicon">
        <span class="title-text">Fayala Hakim</span>
      </div>
    </div>

    <!-- Profile photo -->
    <div class="profile-section">
      <img src="/images/profile-picture.png" alt="Fayala Hakim" class="profile-img">
    </div>

    <!-- Navigation menu -->
    <ul class="nav-menu">
      <li v-for="item in navItems" :key="item.id">
        <a 
          href="#" 
          @click.prevent="navigate(item.id)"
          :class="{ active: activeSection === item.id }"
          v-html="icons[item.icon] + ' ' + item.label.value"
        />
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.sidebar-menu {
  width: 280px;
  background: #FFFFFF;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
  padding: 20px 0;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
  z-index: 1000;
  left: 0;
  top: 0;
  transition: transform 0.3s ease;
}

.sidebar-header {
  padding: 0 20px 20px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 20px;
}

.site-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.favicon {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  object-fit: cover;
}

.title-text {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
}

.profile-section {
  padding: 0 20px 20px;
  text-align: center;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 20px;
}

.profile-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto;
  display: block;
}

.nav-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-menu li {
  margin: 0;
}

.nav-menu a {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #333333;
  text-decoration: none;
  padding: 10px 15px;
  font-size: 14px;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  margin: 0 10px;
}

.nav-menu a svg {
  flex-shrink: 0;
  color: #666666;
  transition: color 0.2s ease;
}

.nav-menu a:hover {
  background-color: #f8f9fa;
  color: #007BFF;
}

.nav-menu a:hover svg {
  color: #007BFF;
}

.nav-menu a.active {
  background-color: #e9ecef;
  color: #007BFF;
  font-weight: 600;
  border-left: 3px solid #007BFF;
}

.nav-menu a.active svg {
  color: #007BFF;
}

@media (max-width: 900px) {
  .sidebar-menu {
    transform: translateX(-100%);
  }
  
  .sidebar-menu.active {
    transform: translateX(0);
  }
}
</style>
