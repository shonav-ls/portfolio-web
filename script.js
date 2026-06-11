// ========== MOBILE NAV TOGGLE ==========
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// ========== SKILL BAR ANIMATION ==========
function animateBars() {
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width;
  });
}

// Intersection Observer for skill bars
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBars();
      skillObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillSection = document.querySelector('.skills-section');
if (skillSection) skillObserver.observe(skillSection);

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll(
  '.project-card, .about-card, .about-text, .skills-category, .soft-skills-section, .contact-info, .contact-form, .stat'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ========== CONTACT FORM ==========
function sendMessage() {
  const name    = document.getElementById('name')?.value.trim();
  const email   = document.getElementById('email')?.value.trim();
  const subject = document.getElementById('subject')?.value.trim();
  const message = document.getElementById('message')?.value.trim();
  const feedback = document.getElementById('form-feedback');

  if (!name || !email || !message) {
    feedback.style.color = '#f87171';
    feedback.textContent = '⚠️ Please fill in all required fields.';
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    feedback.style.color = '#f87171';
    feedback.textContent = '⚠️ Please enter a valid email address.';
    return;
  }

  feedback.style.color = '#4ade80';
  feedback.textContent = `✅ Thank you, ${name}! Your message has been sent.`;

  // Clear fields
  document.getElementById('name').value    = '';
  document.getElementById('email').value   = '';
  document.getElementById('subject').value = '';
  document.getElementById('message').value = '';

  setTimeout(() => { feedback.textContent = ''; }, 4000);
}

// ========== HERO ENTRANCE ==========
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  const heroVisual  = document.querySelector('.hero-visual');
  if (heroContent) {
    heroContent.style.animation = 'fadeUp 0.8s ease forwards';
  }
  if (heroVisual) {
    heroVisual.style.animation = 'fadeUp 0.8s 0.2s ease forwards';
    heroVisual.style.opacity = '0';
  }
});

// CSS keyframe injection
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);


function sendToWhatsApp(event) {
  // Page refresh aagamal thadukka
  event.preventDefault();

  // HTML-la irunthu user type panna data-va edukkurom
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // Unga WhatsApp number (India code 91 oda irukkanum, '+' thevayilla)
  const phoneNumber = "918248998422"; 

  // WhatsApp-la anuppa vendiya message format
  const whatsappMessage = `Hello Shona, new message from your portfolio!\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* ${message}`;

  // Text-a URL format-ku mathurathu (spaces & special characters handle panna)
  const encodedMessage = encodeURIComponent(whatsappMessage);

  // WhatsApp wa.me link generate panrathu
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  // Puthu tab-la WhatsApp open panna
  window.open(whatsappURL, "_blank");
}

function sendMessage() {
  // Input box-la irunthu data edukkurom
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // Box empty-a iruntha alert kaatta (Optional safety)
  if(!name || !email || !message) {
    alert("Please fill all required fields!");
    return;
  }

  // Unga WhatsApp Number
  const phoneNumber = "918248998422"; 

  // WhatsApp Message Format
  const whatsappMessage = `Hello Shona, new message from your portfolio!\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* ${message}`;

  // URL create panni open panrathu
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappURL, "_blank");
}