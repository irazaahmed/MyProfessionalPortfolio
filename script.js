document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const backToTopBtn = document.getElementById("back-to-top");
  const whatsappBtn = document.getElementById("whatsapp-btn");
  const loader = document.getElementById("loader");
  
  // Load theme preference
  function loadTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
      body.classList.add("dark-mode");
      themeToggleBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    } else {
      body.classList.remove("dark-mode");
      themeToggleBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    }
  }
  
  // Toggle theme
  themeToggleBtn.addEventListener("click", () => {
    const isDarkMode = body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    loadTheme();
  });

  // Mobile menu toggle
  mobileMenuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });

  // Scroll to top button visibility and WhatsApp button position
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
      whatsappBtn.classList.add("adjust-position");
    } else {
      backToTopBtn.classList.remove("show");
      whatsappBtn.classList.remove("adjust-position");
    }
  });

  // Back to top functionality
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Loader functionality
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 1500);
  });

  // Initial call to load theme
  loadTheme();

  // Typing animation
  const roles = ["Frontend Developer", "CEO of Cyburm Solutions", "AI Enthusiast"];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000;
  let roleIndex = 0;
  let charIndex = 0;
  const animatedTextElement = document.getElementById("animated-text");

  function type() {
      if (charIndex < roles[roleIndex].length) {
          animatedTextElement.textContent += roles[roleIndex].charAt(charIndex);
          charIndex++;
          setTimeout(type, typingSpeed);
      } else {
          setTimeout(erase, newTextDelay);
      }
  }

  function erase() {
      if (charIndex > 0) {
          animatedTextElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
          charIndex--;
          setTimeout(erase, erasingSpeed);
      } else {
          roleIndex++;
          if (roleIndex >= roles.length) {
              roleIndex = 0;
          }
          setTimeout(type, typingSpeed);
      }
  }
  type();
});
