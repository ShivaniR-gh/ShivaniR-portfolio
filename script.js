/* =========================
   SMOOTH SCROLL (NAV LINKS)
========================= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* =========================
   NAVBAR SCROLL POLISH
========================= */
const navContainer = document.querySelector(".nav-container");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navContainer.style.padding = "10px 30px";
    navContainer.style.background = "rgba(15, 23, 42, 0.95)";
  } else {
    navContainer.style.padding = "14px 34px";
    navContainer.style.background = "rgba(15, 23, 42, 0.9)";
  }
});

/* =========================
   SECTION FADE-IN (CLEAN)
========================= */
const revealElements = document.querySelectorAll(
  ".section, .project-card, .feedback-card"
);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

/* =========================
   PROJECT CARD FOCUS
========================= */
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    document
      .querySelectorAll(".project-card")
      .forEach(c => c.classList.remove("active"));

    card.classList.add("active");
  });
});

/* =========================
   IMAGE DEPTH (VERY SUBTLE)
========================= */
const imageWrapper = document.querySelector(".image-wrapper");

if (imageWrapper) {
  imageWrapper.addEventListener("mousemove", e => {
    const rect = imageWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * 4;
    const rotateY = ((x / rect.width) - 0.5) * -4;

    imageWrapper.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  imageWrapper.addEventListener("mouseleave", () => {
    imageWrapper.style.transform = "rotateX(0) rotateY(0)";
  });
}
/* =========================
   FEEDBACK → EMAIL (EmailJS)
========================= */
const form = document.getElementById("feedbackForm");
const statusMsg = document.getElementById("feedbackStatus");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      this
    ).then(
      () => {
        statusMsg.textContent = "Thank you! Your feedback has been sent.";
        form.reset();
      },
      (error) => {
        statusMsg.textContent = "Something went wrong. Please try again.";
        console.error(error);
      }
    );
  });
}
