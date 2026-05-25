const LINES = [
  "> Hey! Curious to see my website?",
  "> Please type '.run' to open it."
];

const output   = document.getElementById('terminal-output');
const input    = document.getElementById('terminal-input');
const intro    = document.getElementById('intro');
const main     = document.getElementById('main');
const navbar   = document.getElementById('navbar');

let lineIdx = 0;
let charIdx = 0;

function typeLine() {
  if (lineIdx >= LINES.length) {
    input.focus();
    return;
  }

  const text = LINES[lineIdx];

  if (charIdx === 0) {
    const div = document.createElement('div');
    div.classList.add('line');
    div.id = 'tl-' + lineIdx;
    output.appendChild(div);
  }

  document.getElementById('tl-' + lineIdx).textContent = text.slice(0, charIdx + 1);
  charIdx++;

  if (charIdx >= text.length) {
    lineIdx++;
    charIdx = 0;
    setTimeout(typeLine, 420);
  } else {
    setTimeout(typeLine, 32);
  }
}

setTimeout(typeLine, 700);

document.getElementById('terminal-body').addEventListener('click', () => input.focus());

input.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  const val = input.value.trim().toLowerCase();

  if (val === '.run') {
    appendLine('> .run');
    appendLine('Launching portfolio...', 'dim');
    input.value = '';
    input.disabled = true;

    document.querySelector('.rocket').classList.add('launching');

    setTimeout(() => {
      intro.classList.add('fade-out');
      main.classList.add('visible');
      document.body.classList.add('loaded');

      setTimeout(() => {
        document.querySelector('#hero .reveal')?.classList.add('visible');
        initReveal();
      }, 350);
    }, 1000);

  } else if (val !== '') {
    appendLine(`command not found: ${input.value.trim()}`, 'error');
    input.value = '';
  }
});

function appendLine(text, cls) {
  const div = document.createElement('div');
  div.classList.add('line');
  if (cls) div.classList.add(cls);
  div.textContent = text;
  output.appendChild(div);
}

/* ─── Navbar scroll shadow ─────────────────── */

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ─── Scroll reveal ────────────────────────── */

function initReveal() {
  const els = document.querySelectorAll('#main .reveal:not(.visible)');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ─── Smooth scroll for nav links ─────────── */

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
