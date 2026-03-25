// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .skill-category, .project-card, .timeline-item, .achievement-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Contact form
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button');
  const formData = new FormData(form);

  btn.textContent = 'Sending...';
  btn.disabled = true;

  fetch(form.action, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      btn.textContent = 'Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    } else {
      throw new Error('Form submission failed');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    btn.textContent = 'Error - Try Again';
    btn.disabled = false;
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    }, 3000);
  });
}

// Multilingual name cycling
const names = [
  { text: 'Susee Karthika Arunachalam',        lang: 'English', font: 'Poppins, sans-serif' },
  { text: 'சுசீ கார்த்திகா அருணாசலம்',       lang: 'Tamil',   font: "'Noto Sans Tamil', sans-serif" },
  { text: 'सुसी कार्तिका अरुणाचलम',          lang: 'Hindi',   font: "'Noto Sans Devanagari', sans-serif" },
  { text: 'సుసీ కార్తీక అరుణాచలం',          lang: 'Telugu',  font: "'Noto Sans Telugu', sans-serif" },
  { text: 'Susée Karthika Arunachalam',         lang: 'French',  font: 'Poppins, sans-serif' },
];

const heroName = document.getElementById('hero-name');
const langTags = document.querySelectorAll('.lang-name');
let nameIndex = 0;

function cycleName() {
  const current = names[nameIndex];

  heroName.style.opacity = '0';
  setTimeout(() => {
    heroName.textContent = current.text;
    heroName.style.fontFamily = current.font;
    heroName.style.opacity = '1';
  }, 350);

  langTags.forEach(tag => {
    tag.classList.toggle('active', tag.dataset.lang === current.lang);
  });

  nameIndex = (nameIndex + 1) % names.length;
}

cycleName(); // Start with first name
setInterval(cycleName, 2200);

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
