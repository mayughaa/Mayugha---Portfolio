/* ==========================================================================
   Mayugha J - BCA (AI & Data Analytics) 1st-Year Portfolio
   Vanilla JavaScript - Beginner-friendly, modular, and dependency-free.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year dynamically in footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. RESPONSIVE HAMBURGER NAVIGATION
     ------------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a navigation link is clicked
  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  /* ------------------------------------------------------------------------
     2. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL & 7. BACK-TO-TOP BUTTON
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTop');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Highlight active section link in navbar
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Show/hide Back-to-Top button
    if (scrollY > 450) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  }

  window.addEventListener('scroll', handleScroll);

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     3. SCROLL-BASED REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     4. TYPING ANIMATION IN HERO SECTION
     ------------------------------------------------------------------------ */
  const typingElement = document.getElementById('typingText');
  const phrases = [
    'studying BCA (AI & Data Analytics).',
    'learning C, Python & Web Development.',
    'building academic mini-projects.',
    'exploring Computer Science fundamentals.'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingElement) return;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typingSpeed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1600; // Pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  /* ------------------------------------------------------------------------
     5. DARK / LIGHT MODE TOGGLE (Saved in LocalStorage)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolioTheme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.textContent = '🌙';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    themeToggle.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('portfolioTheme', isLight ? 'light' : 'dark');
  });

  /* ------------------------------------------------------------------------
     6. EDITABLE TECHNICAL SKILLS (Remove unlearned / Add new skills)
     ------------------------------------------------------------------------ */
  const toggleSkillEditBtn = document.getElementById('toggleSkillEdit');
  const addSkillForm = document.getElementById('addSkillForm');

  toggleSkillEditBtn.addEventListener('click', () => {
    document.body.classList.toggle('skills-editing');
    const isEditing = document.body.classList.contains('skills-editing');
    addSkillForm.classList.toggle('hidden', !isEditing);
    toggleSkillEditBtn.textContent = isEditing ? '✅ Done Editing' : '✏️ Customize Skills';
  });

  // Event delegation to remove any skill item when its '×' button is clicked
  document.querySelector('.skills-grid').addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-skill-btn')) {
      const skillItem = e.target.closest('.skill-item');
      if (skillItem) {
        skillItem.remove();
      }
    }
  });

  // Add a new skill item to the chosen category card
  addSkillForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('newSkillName');
    const categorySelect = document.getElementById('newSkillCategory');
    const levelSelect = document.getElementById('newSkillLevel');

    const skillName = nameInput.value.trim();
    if (!skillName) return;

    const targetCard = document.querySelector(
      `.skill-category-card[data-category="${categorySelect.value}"] .skill-list`
    );

    if (targetCard) {
      const li = document.createElement('li');
      li.className = 'skill-item';
      li.innerHTML = `
        <div class="skill-info">
          <span class="skill-name"></span>
          <span class="skill-badge"></span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width: 50%;"></div></div>
        <button class="remove-skill-btn" title="Remove skill">&times;</button>
      `;
      li.querySelector('.skill-name').textContent = skillName;
      li.querySelector('.skill-badge').textContent = levelSelect.value;
      targetCard.appendChild(li);
      nameInput.value = '';
    }
  });

  /* ------------------------------------------------------------------------
     8. ACHIEVEMENT CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const achievementCards = document.querySelectorAll('.achievement-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      achievementCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.classList.remove('hidden-card');
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. CERTIFICATE & PROOF PREVIEW MODAL INTERACTION
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('proofModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalImg = document.getElementById('modalImg');

  document.querySelectorAll('.view-proof-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.getAttribute('data-title');
      modalMeta.textContent = `${btn.getAttribute('data-issuer')} • ${btn.getAttribute('data-date')}`;
      modalImg.src = btn.getAttribute('data-img');
      modal.classList.add('open');
    });
  });

  closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // Alert helper for placeholder live demo links
  document.querySelectorAll('.demo-placeholder-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Placeholder link: Host this project on GitHub Pages or Vercel and update the href attribute!');
    });
  });

  /* ------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION (No fake backend submission)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Reset previous messages
    nameError.textContent = '';
    emailError.textContent = '';
    subjectError.textContent = '';
    messageError.textContent = '';
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';

    let isValid = true;

    if (name.value.trim().length < 2) {
      nameError.textContent = 'Please enter your name (at least 2 characters).';
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (subject.value.trim().length < 3) {
      subjectError.textContent = 'Please enter a short subject.';
      isValid = false;
    }

    if (message.value.trim().length < 10) {
      messageError.textContent = 'Please write a message of at least 10 characters.';
      isValid = false;
    }

    if (isValid) {
      // Honest frontend-only behavior: opens default mail client with prefilled fields
      const mailtoLink = `mailto:mayughajyothi@gmail.com?subject=${encodeURIComponent(
        subject.value.trim()
      )}&body=${encodeURIComponent(
        `Hi Mayugha, I am ${name.value.trim()} (${email.value.trim()}).

${message.value.trim()}`
      )}`;

      formFeedback.classList.add('success');
      formFeedback.innerHTML = `✅ All fields validated! Since this is a static frontend site without a backend server, <a href="${mailtoLink}" style="text-decoration:underline; font-weight:700;">click here to send via your email app</a>.`;
    }
  });
});
