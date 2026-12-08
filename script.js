document.addEventListener("DOMContentLoaded", () => {
  const mobileMenu = document.getElementById("mobile-menu");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const contactForm = document.getElementById("contactForm");

  // 1. Mobile Hamburger Menu Toggle
  if (mobileMenu && navMenu) {
    mobileMenu.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // 2. Smooth Link Scroll & Mobile Menu Close
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // Close mobile menu on click
      if (navMenu) {
        navMenu.classList.remove("active");
      }

      // Update active nav link indicator
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // 3. Contact Form Submission Handler
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("name").value;
      
      // Feedback on form submission
      alert(`Thank you, ${name}! Your message has been sent successfully. Zahid Khan will get back to you soon.`);
      
      contactForm.reset();
    });
  }

  // 4. Highlight Active Navigation Item On Scroll
  window.addEventListener("scroll", () => {
    let currentSection = "";
    const sections = document.querySelectorAll("section");

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
});