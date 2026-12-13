const intro = document.getElementById('intro');
const doorButton = document.getElementById('openIntro');
const skipButton = document.getElementById('skipIntro');
const blessingText = document.getElementById('blessingText');
const scrollButton = document.getElementById('scrollFromBlessing');
let doorOpened = false;
let invitationEntered = false;

function createPetals(count = 54) {
  const layer = document.getElementById('introPetals');
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('i');
    petal.className = 'intro-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--dur', `${3.8 + Math.random() * 3.2}s`);
    petal.style.setProperty('--drift', `${-100 + Math.random() * 200}px`);
    petal.style.animationDelay = `${Math.random() * .7}s`;
    layer.appendChild(petal);
    window.setTimeout(() => petal.remove(), 7600);
  }
}

function revealGanapathi() {
  if (doorOpened) return;
  doorOpened = true;
  intro.classList.add('door-opening');
  createPetals(32);
  window.setTimeout(() => {
    intro.classList.add('ganesha-revealed');
    window.setTimeout(() => {
      blessingText.classList.add('show');
      window.setTimeout(() => scrollButton.classList.add('show'), 2600);
    }, 650);
  }, 1050);
}

function enterInvitation() {
  if (invitationEntered) return;
  invitationEntered = true;
  createPetals(76);
  intro.classList.add('hidden');
  window.setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('couple').scrollIntoView({ behavior: 'smooth' });
  }, 950);
}

doorButton.addEventListener('click', revealGanapathi);
scrollButton.addEventListener('click', enterInvitation);

// Once the shloka and scroll cue are visible, a natural wheel or swipe also enters the invitation.
let touchStartY = null;
window.addEventListener('wheel', (event) => {
  if (intro.classList.contains('ganesha-revealed') && scrollButton.classList.contains('show') && event.deltaY > 12) {
    enterInvitation();
  }
}, { passive: true });
window.addEventListener('touchstart', (event) => {
  touchStartY = event.touches[0]?.clientY ?? null;
}, { passive: true });
window.addEventListener('touchend', (event) => {
  if (touchStartY === null) return;
  const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY;
  if (intro.classList.contains('ganesha-revealed') && scrollButton.classList.contains('show') && touchStartY - touchEndY > 35) {
    enterInvitation();
  }
  touchStartY = null;
}, { passive: true });
skipButton.addEventListener('click', enterInvitation);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, [data-reveal]').forEach(el => observer.observe(el));

const rsvp = document.getElementById('rsvpButton');
const hostNumber = ''; // Add host WhatsApp number with country code, digits only, e.g. 91XXXXXXXXXX
rsvp.addEventListener('click', (event) => {
  if (!hostNumber) {
    event.preventDefault();
    alert('RSVP WhatsApp number is not configured yet. The family contact number will be added before publishing the final invitation.');
    return;
  }
  const message = encodeURIComponent('Namaskara! I would like to RSVP for the wedding of Vijay Kumar D R and Pragathi.');
  rsvp.href = `https://wa.me/${hostNumber}?text=${message}`;
});

document.getElementById('langToggle').addEventListener('click', () => {
  alert('ಕನ್ನಡ ಆಶೀರ್ವಾದ ಮತ್ತು ಮಂತ್ರವನ್ನು ಆಹ್ವಾನದಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ.');
});
