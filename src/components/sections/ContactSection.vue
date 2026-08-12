<script setup>
import { ref, computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';
import AppButton from '../ui/AppButton.vue';

const currentLang = computed(() => globalState.lang);

const formData = ref({ name: '', email: '', company: '', subject: '', message: '' });
const formStatus = ref({ loading: false, success: false, error: false });

const maxChar = 1000;
const charCount = computed(() => formData.value.message.length);
const isCharLimitWarning = computed(() => charCount.value > maxChar * 0.9);

const translations = {
  fr: {
    eyebrow: 'Contact',
    title: 'Me Contacter',
    subtitle: "N'hésitez pas à me contacter en utilisant le formulaire ci-dessous.",
    contactInfo: 'Informations de Contact',
    emailLabel: 'Email',
    emailAction: 'Envoyer un Email',
    locLabel: 'Localisation',
    locValue: 'Saint-Étienne, France',
    respLabel: 'Temps de Réponse',
    respValue: 'Dans les 24 heures',
    availLabel: 'Disponibilité',
    availValue: 'Ouvert aux opportunités',
    formTitle: 'Envoyez-moi un Message',
    formDesc: "Vous avez un projet en tête ou souhaitez discuter d'opportunités ? J'aimerais beaucoup vous entendre !",
    lblDetails: 'Nom Complet *',
    lblEmail: 'Adresse Email *',
    lblCompany: 'Entreprise/Organisation',
    lblSubject: 'Sujet *',
    lblMessage: 'Message *',
    phMessage: 'Parlez-moi de votre projet, vos idées, ou comment je peux vous aider...',
    btnSend: 'Envoyer le Message',
    btnLoading: 'Envoi en cours...',
    btnReset: 'Effacer le Formulaire',
    subjects: { def: 'Sélectionnez un sujet', project: 'Demande de Projet', job: "Opportunité d'Emploi", collab: 'Collaboration', consult: 'Consultation', general: 'Question Générale', other: 'Autre' },
    successTitle: 'Client Email Ouvert !',
    successText: "Votre client email devrait s'être ouvert avec le message pré-rempli. Veuillez envoyer l'email depuis votre client pour terminer.",
    errorTitle: 'Champs manquants',
    errorText: 'Veuillez remplir tous les champs obligatoires avant de soumettre.',
    socialTitle: 'Connectez-vous avec Moi',
  },
  en: {
    eyebrow: 'Contact',
    title: 'Get In Touch',
    subtitle: 'Feel free to reach out using the form below.',
    contactInfo: 'Contact Information',
    emailLabel: 'Email',
    emailAction: 'Send an Email',
    locLabel: 'Location',
    locValue: 'Saint-Étienne, France',
    respLabel: 'Response Time',
    respValue: 'Within 24 hours',
    availLabel: 'Availability',
    availValue: 'Open for opportunities',
    formTitle: 'Send Me a Message',
    formDesc: "Have a project in mind or want to discuss opportunities? I'd love to hear from you!",
    lblDetails: 'Full Name *',
    lblEmail: 'Email Address *',
    lblCompany: 'Company/Organization',
    lblSubject: 'Subject *',
    lblMessage: 'Message *',
    phMessage: 'Tell me about your project, your ideas, or how I can help you...',
    btnSend: 'Send Message',
    btnLoading: 'Sending...',
    btnReset: 'Clear Form',
    subjects: { def: 'Select a subject', project: 'Project Inquiry', job: 'Job Opportunity', collab: 'Collaboration', consult: 'Consultation', general: 'General Question', other: 'Other' },
    successTitle: 'Email Client Opened!',
    successText: 'Your email client should have opened with the message pre-filled. Please send the email from your email client to complete the process.',
    errorTitle: 'Please Fill Required Fields',
    errorText: 'Please make sure to fill in all required fields (Name, Email, Subject, and Message) before submitting the form.',
    socialTitle: 'Connect With Me',
  },
};

const t = computed(() => translations[currentLang.value]);

const handleSubmit = () => {
  if (!formData.value.name || !formData.value.email || !formData.value.subject || !formData.value.message) {
    formStatus.value.error = true;
    formStatus.value.success = false;
    setTimeout(() => (formStatus.value.error = false), 4000);
    return;
  }

  formStatus.value.loading = true;
  formStatus.value.error = false;

  const emailSubject = `Contact Portfolio: ${formData.value.subject}`;
  const emailBody = `Bonjour Hakim,

Je vous contacte via le formulaire de contact de votre portfolio.

Nom: ${formData.value.name}
Email: ${formData.value.email}
${formData.value.company ? `Entreprise: ${formData.value.company}` : ''}

Sujet: ${formData.value.subject}

Message:
${formData.value.message}

Cordialement,
${formData.value.name}`;

  const mailtoLink = `mailto:hfayala53@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  setTimeout(() => {
    window.location.href = mailtoLink;
    formStatus.value.loading = false;
    formStatus.value.success = true;
    formData.value = { name: '', email: '', company: '', subject: '', message: '' };
    setTimeout(() => (formStatus.value.success = false), 5000);
  }, 1000);
};

const handleReset = () => {
  formData.value = { name: '', email: '', company: '', subject: '', message: '' };
  formStatus.value.success = false;
  formStatus.value.error = false;
};
</script>

<template>
  <SectionShell id="contact">
    <div class="section-header" v-reveal>
      <p class="eyebrow">{{ t.eyebrow }}</p>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="contact-grid">
      <div class="contact-info" v-reveal>
        <h3 class="block-title">{{ t.contactInfo }}</h3>
        <div class="info-cards">
          <div class="info-card surface-card">
            <div class="info-icon"><i class="fas fa-envelope"></i></div>
            <h4>{{ t.emailLabel }}</h4>
            <p>hfayala53@gmail.com</p>
            <a href="mailto:hfayala53@gmail.com" class="info-link">{{ t.emailAction }}</a>
          </div>
          <div class="info-card surface-card">
            <div class="info-icon"><i class="fas fa-location-dot"></i></div>
            <h4>{{ t.locLabel }}</h4>
            <p>{{ t.locValue }}</p>
          </div>
          <div class="info-card surface-card">
            <div class="info-icon"><i class="fas fa-clock"></i></div>
            <h4>{{ t.respLabel }}</h4>
            <p>{{ t.respValue }}</p>
          </div>
          <div class="info-card surface-card">
            <div class="info-icon"><i class="fas fa-briefcase"></i></div>
            <h4>{{ t.availLabel }}</h4>
            <p>{{ t.availValue }}</p>
          </div>
        </div>

        <h3 class="block-title social-title">{{ t.socialTitle }}</h3>
        <div class="social-links">
          <a href="https://www.linkedin.com/in/hakim-fayala/" target="_blank" rel="noopener noreferrer" class="social-link">
            <i class="fab fa-linkedin-in"></i> LinkedIn
          </a>
          <a href="https://github.com/1p0tato1" target="_blank" rel="noopener noreferrer" class="social-link">
            <i class="fab fa-github"></i> GitHub
          </a>
        </div>
      </div>

      <div class="contact-form-wrapper surface-card" v-reveal="{ delay: 120 }">
        <h3 class="block-title">{{ t.formTitle }}</h3>
        <p class="form-desc">{{ t.formDesc }}</p>

        <form @submit.prevent="handleSubmit" class="contact-form">
          <div class="form-group" :class="{ 'has-value': formData.name }">
            <label>{{ t.lblDetails }}</label>
            <input type="text" v-model="formData.name" required />
          </div>

          <div class="form-group" :class="{ 'has-value': formData.email }">
            <label>{{ t.lblEmail }}</label>
            <input type="email" v-model="formData.email" required />
          </div>

          <div class="form-group" :class="{ 'has-value': formData.company }">
            <label>{{ t.lblCompany }}</label>
            <input type="text" v-model="formData.company" />
          </div>

          <div class="form-group" :class="{ 'has-value': formData.subject }">
            <label>{{ t.lblSubject }}</label>
            <select v-model="formData.subject" required>
              <option value="" disabled selected>{{ t.subjects.def }}</option>
              <option value="Project Inquiry">{{ t.subjects.project }}</option>
              <option value="Job Opportunity">{{ t.subjects.job }}</option>
              <option value="Collaboration">{{ t.subjects.collab }}</option>
              <option value="Consultation">{{ t.subjects.consult }}</option>
              <option value="General Question">{{ t.subjects.general }}</option>
              <option value="Other">{{ t.subjects.other }}</option>
            </select>
          </div>

          <div class="form-group form-group-full" :class="{ 'has-value': formData.message }">
            <label>{{ t.lblMessage }}</label>
            <textarea v-model="formData.message" rows="5" required :placeholder="t.phMessage" :maxlength="maxChar"></textarea>
            <div class="char-counter" :class="{ warning: isCharLimitWarning }">{{ charCount }}/{{ maxChar }}</div>
          </div>

          <div class="form-actions">
            <AppButton type="submit" :disabled="formStatus.loading">
              {{ formStatus.loading ? t.btnLoading : t.btnSend }}
            </AppButton>
            <AppButton type="button" variant="secondary" @click="handleReset">{{ t.btnReset }}</AppButton>
          </div>
        </form>
      </div>
    </div>

    <Transition name="modal-fade">
      <div v-if="formStatus.success" class="status-modal success">
        <div class="status-icon"><i class="fas fa-check"></i></div>
        <h3>{{ t.successTitle }}</h3>
        <p>{{ t.successText }}</p>
      </div>
    </Transition>

    <Transition name="modal-fade">
      <div v-if="formStatus.error" class="status-modal error">
        <div class="status-icon"><i class="fas fa-xmark"></i></div>
        <h3>{{ t.errorTitle }}</h3>
        <p>{{ t.errorText }}</p>
      </div>
    </Transition>
  </SectionShell>
</template>

<style scoped>
.section-header {
  text-align: center;
  margin-inline: auto;
  margin-bottom: 3.5rem;
  max-width: 640px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

.block-title {
  font-size: 1.15rem;
  margin-bottom: 1.25rem;
}

.social-title {
  margin-top: 2.5rem;
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.info-card {
  padding: 1.5rem;
  text-align: center;
}

.info-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.9rem;
}

.info-card h4 {
  font-size: 0.95rem;
  margin-bottom: 0.35rem;
}

.info-card p {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.info-link {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: var(--color-accent);
}

.social-links {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 1.1rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated-2);
  font-size: 0.85rem;
  font-weight: 500;
  transition: all var(--transition-fast) var(--ease-premium);
}

.social-link:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  transform: translateY(-2px);
}

.contact-form-wrapper {
  padding: 2.25rem;
}

.form-desc {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1.75rem;
}

.contact-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group-full {
  grid-column: 1 / -1;
  position: relative;
}

.form-group label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.7rem 0.85rem;
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.9rem;
  transition: border-color var(--transition-fast) var(--ease-premium);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--color-accent);
}

.form-group textarea {
  resize: vertical;
  min-height: 110px;
}

.char-counter {
  position: absolute;
  bottom: -1.3rem;
  right: 0;
  font-size: 0.75rem;
  color: var(--color-text-tertiary);
}

.char-counter.warning {
  color: var(--color-warning);
}

.form-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.status-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2000;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  max-width: 420px;
  width: 90%;
  text-align: center;
  box-shadow: var(--shadow-lg);
}

.status-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: #fff;
  font-size: 1.3rem;
}

.status-modal.success .status-icon {
  background: var(--color-success);
}

.status-modal.error .status-icon {
  background: var(--color-error);
}

.status-modal h3 {
  margin-bottom: 0.6rem;
  font-size: 1.15rem;
}

.status-modal p {
  color: var(--color-text-secondary);
  font-size: 0.88rem;
  line-height: 1.5;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-base) var(--ease-premium), transform var(--transition-base) var(--ease-premium);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.92);
}

@media (min-width: 960px) {
  .contact-grid {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 3rem;
  }
}

@media (max-width: 560px) {
  .info-cards {
    grid-template-columns: 1fr;
  }

  .contact-form {
    grid-template-columns: 1fr;
  }
}
</style>
