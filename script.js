const intro = document.getElementById('intro');
const video = document.getElementById('introVideo');
const enter = document.getElementById('openIntro');
const skip = document.getElementById('skipIntro');
let entered = false;

function showerPetals() {
  const layer = document.getElementById('introPetals');
  if (!layer) return;
  for (let i = 0; i < 54; i++) {
    const petal = document.createElement('i');
    petal.className = 'intro-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--dur', `${3.2 + Math.random() * 2.8}s`);
    petal.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
    petal.style.animationDelay = `${Math.random() * .9}s`;
    layer.appendChild(petal);
    setTimeout(() => petal.remove(), 7000);
  }
}
function enterInvitation() {
  if (entered) return;
  entered = true;
  showerPetals();
  intro.classList.add('hidden');
  document.body.classList.remove('intro-active');
}
function playIntro() {
  video.currentTime = 0;
  video.play().then(() => {
    enter.textContent = 'OPENING…';
    enter.disabled = true;
    video.onended = enterInvitation;
    // Safety fallback in case mobile browsers do not dispatch ended.
    setTimeout(enterInvitation, 10500);
  }).catch(() => {
    enter.textContent = 'TAP TO PLAY INTRO';
    enter.disabled = false;
  });
}
enter.addEventListener('click', playIntro);
skip.addEventListener('click', enterInvitation);
video.addEventListener('click', () => { if (!video.paused) enterInvitation(); });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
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
  alert('Kannada translation will be added in the final content pass. The Kannada blessing and mantra are already included.');
});
