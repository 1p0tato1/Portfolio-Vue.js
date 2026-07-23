<script setup>
import { computed } from 'vue';
import { globalState } from '../state.js';

const currentLang = computed(() => globalState.lang);

const emit = defineEmits(['changePage']);

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    headerTitle: isEn ? 'Welcome to My Portfolio' : 'Bienvenue dans Mon Portfolio',
    headerSub: isEn ? 'Discover my journey, skills, and passion' : 'Découvrez mon parcours, mes compétences et ma passion',
    cardName: 'Fayala Hakim',
    cardRole: isEn ? 'Engineering Student' : 'Étudiant Ingénieur',
    location: isEn ? 'France' : 'Saint-Étienne, France',
    aboutTitle: isEn ? 'About Me' : 'À Propos de Moi',
    aboutText: isEn 
      ? 'Curious student & self-driven developer focused on building clean, accessible and efficient web experiences while continuously learning core CS concepts.'
      : "Étudiant curieux et développeur autodidacte, concentré sur la création d'expériences web propres, accessibles et efficaces tout en apprenant continuellement les concepts fondamentaux de l'informatique.",
    skillsTitle: isEn ? 'Key Skills' : 'Compétences Clés',
    btnContact: isEn ? 'Contact' : 'Contact',
    btnBack: isEn ? 'Back' : 'Retour',
    contactTitle: isEn ? 'Contact Info' : 'Informations de Contact',
    contactRole: isEn ? 'Engineering Student' : 'Étudiant Ingénieur',
    contactStatus: isEn ? 'Currently in training as an engineer' : 'En cours de formation',
    cvLink: isEn ? '/pdfs/cv-en.pdf' : '/pdfs/cv-fr.pdf'
  };
});
</script>

<template>
  <main class="home-content">
    <section id="Home" class="home-section">
      <div class="home-image">
        <img src="/images/profile-picture.png" alt="Fayala Hakim" class="profile-photo">
      </div>
      
      <div class="home-description">
        <h1 class="home-title">{{ t.headerTitle }}</h1>
        <p class="home-subtitle">{{ t.headerSub }}</p>
        
        <div class="about-content">
          <h2>{{ t.aboutTitle }}</h2>
          <p class="about-text">{{ t.aboutText }}</p>
        </div>
        
        <div class="skills-preview">
          <h3>{{ t.skillsTitle }}</h3>
          <div class="skill-icons">
            <div class="skill-icon"><i class="fab fa-html5"></i><span>HTML</span></div>
            <div class="skill-icon"><i class="fab fa-css3-alt"></i><span>CSS</span></div>
            <div class="skill-icon"><i class="fab fa-js"></i><span>JS</span></div>
            <div class="skill-icon"><i class="fab fa-python"></i><span>Python</span></div>
            <div class="skill-icon"><i class="fab fa-git-alt"></i><span>Git</span></div>
            <div class="skill-icon">
              <img src="/images/cpp-logo.png" alt="C++" class="cpp-logo" />
              <span>C++</span>
            </div>
            <div class="skill-icon"><i class="fas fa-database"></i><span>SQL</span></div>
          </div>
        </div>
        
        <button class="btn-contact" @click="emit('changePage', 'Contact')">
          <i class="fas fa-envelope"></i> {{ t.btnContact }}
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-content {
  width: 100%;
  padding: 40px 0;
}

.home-section {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 0 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.home-image {
  width: 45%;
  flex-shrink: 0;
}

.profile-photo {
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.home-description {
  width: 50%;
  padding-left: 30px;
}

.home-title {
  font-size: 24px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 15px;
}

.home-subtitle {
  font-size: 16px;
  line-height: 1.6;
  color: #666666;
  margin-bottom: 25px;
}

.about-content {
  margin-bottom: 25px;
}

.about-content h2 {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 10px;
}

.about-text {
  font-size: 16px;
  line-height: 1.6;
  color: #333333;
  margin: 0;
}

.skills-preview {
  margin-bottom: 25px;
}

.skills-preview h3 {
  font-size: 18px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 15px;
}

.skill-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-icon {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  background: #f8f9fa;
  border-radius: 6px;
  font-size: 14px;
  color: #333333;
}

.skill-icon i,
.skill-icon .cpp-logo {
  font-size: 18px;
  color: #007BFF;
}

.skill-icon .cpp-logo {
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.btn-contact {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: #007BFF;
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-contact:hover {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

@media (max-width: 768px) {
  .home-section {
    flex-direction: column;
    gap: 20px;
    padding: 0 20px;
  }
  
  .home-image {
    width: 100%;
    text-align: center;
  }
  
  .home-description {
    width: 100%;
    padding-left: 0;
    text-align: center;
  }
  
  .skill-icons {
    justify-content: center;
  }
}
</style>
