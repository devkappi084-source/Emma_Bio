// Scroll-triggered fade-in for milestone cards
const milestones = document.querySelectorAll('.milestone');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // stagger siblings slightly
        const index = [...milestones].indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), index * 40);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

milestones.forEach((m) => observer.observe(m));
