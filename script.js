// ===== GSAP Animations =====
gsap.from(".home-img", {
  opacity: 0,
  y: 80,
  duration: 1
});

gsap.from(".home-content h1", {
  opacity: 0,
  x: -80,
  duration: 1,
  delay: 0.3
});

gsap.from(".home-content h3", {
  opacity: 0,
  x: -60,
  duration: 1,
  delay: 0.5
});

gsap.from(".home-content p", {
  opacity: 0,
  y: 40,
  duration: 1,
  delay: 0.7
});

gsap.from(".social-icons a", {
  opacity: 0,
  y: 30,
  duration: 0.5,
  stagger: 0.15,
  delay: 1
});

gsap.from(".btn", {
  opacity: 0,
  scale: 0.8,
  duration: 0.6,
  delay: 1.2
});


// ===== Typing Animation =====
const textArray = ["Developer", "Designer", "Minecraft PvPer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing-text span");

function typeEffect() {
  const currentText = textArray[textIndex];

  if (!isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex++);
  } else {
    typingElement.textContent = currentText.substring(0, charIndex--);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


// ===== Smooth Scroll (for # links) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const targetId = this.getAttribute("href");

    // ignore empty or just "#"
    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});