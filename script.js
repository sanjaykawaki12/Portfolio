// Navbar glow on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    navbar.style.boxShadow = '0 0 25px #66fcf1';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.7)';
    navbar.style.boxShadow = '0 0 15px #45a29e';
  }
});
if (window.innerWidth < 768) {
  // Disable animations on mobile
  document.querySelectorAll("*").forEach(el => {
    el.style.animation = "none";
    el.style.transition = "none";
  });
}
// 📱 Mobile animation fix
const isMobile = window.innerWidth < 768;

const observerOptions = {
  threshold: isMobile ? 0.05 : 0.2
};


// ===== Typewriter + Glow Anime Effect =====
const textArray = [
  "Yo, I'm Sanjay ⚡",
  "A Software Developer 💻",
  "Welcome to My Protfilo 🌌"
];

let typingDelay = 100;
let erasingDelay = 50;
let newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } 
  else {
    cursorSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } 
  else {
    cursorSpan.classList.remove("typing");
    textArrayIndex++;
    if(textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if(textArray.length) setTimeout(type, newTextDelay + 250);
});
// ===== Timeline Scroll Reveal =====
const timelineItems = document.querySelectorAll(".timeline-item");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          // once visible, stop observing (optional)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.8, // 20% visible
    }
  );

  timelineItems.forEach((item) => observer.observe(item));
} else {
  // fallback: simple scroll check
  const revealTimeline = () => {
    const triggerBottom = window.innerHeight - 100;
    timelineItems.forEach((item) => {
      const boxTop = item.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        item.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", revealTimeline);
  revealTimeline();
}
// ===== Skill & Tools Scroll Drop Animation =====
const skillCards = document.querySelectorAll(".skill-card");
const toolCards = document.querySelectorAll(".tool-card");

const revealCard = (items) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 }
  );

  items.forEach(item => observer.observe(item));
};

revealCard(skillCards);
revealCard(toolCards);

// ===== Project Cards Rotate Scroll Reveal =====
const projectCards = document.querySelectorAll(".project-card");

const revealProjects = () => {
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 }
  );

  projectCards.forEach(card => obs.observe(card));
};

revealProjects();
const internshipCards = document.querySelectorAll(".internship-card");

const revealInternships = () => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  internshipCards.forEach(card => obs.observe(card));
};

revealInternships();


document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function () {
      alert("Your message has been sent successfully! 🙌");
    });
  }

  // already iruka typewriter starter
  if (textArray.length) setTimeout(type, newTextDelay + 250);
});
