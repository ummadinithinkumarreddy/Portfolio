(() => {
  "use strict";

  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  // 1. Mobile Navigation Toggle
  const toggleMenu = (open) => {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("open");
      toggleMenu(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        toggleMenu(false);
      }
    });
  }

  // 2. Active Nav Link Highlighting & Subtle Scroll Reveal
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );

    sections.forEach((section, index) => {
      navObserver.observe(section);
      if (index > 0) {
        section.classList.add("fade-section");
        fadeObserver.observe(section);
      }
    });
  }

  // 3. Contact Form Validation (Client-Side Only)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        formStatus.textContent = "Please enter your name (at least 2 characters).";
        formStatus.className = "form-status error";
        return;
      }

      if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      if (message.length < 10) {
        formStatus.textContent = "Please enter a message of at least 10 characters.";
        formStatus.className = "form-status error";
        return;
      }

      formStatus.textContent =
        "Form validation passed! Note: This static portfolio does not have a backend email service configured—please email nithinreddy8074@gmail.com directly.";
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }

  // 4. Age Calculator Live Demo Placeholder Modal
  const openAgeDemo = document.getElementById("open-age-demo");
  const ageDemoModal = document.getElementById("age-demo-modal");
  const closeAgeDemo = document.getElementById("close-age-demo");
  const ageForm = document.getElementById("age-form");
  const dobInput = document.getElementById("dob");
  const ageError = document.getElementById("age-error");
  const yearsVal = document.getElementById("years-val");
  const monthsVal = document.getElementById("months-val");
  const daysVal = document.getElementById("days-val");

  const setModalOpen = (open) => {
    if (!ageDemoModal) return;
    ageDemoModal.hidden = !open;
    ageDemoModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (openAgeDemo && ageDemoModal) {
    openAgeDemo.addEventListener("click", (event) => {
      if (openAgeDemo.getAttribute("href") === "#age-calculator-demo") {
        event.preventDefault();
        setModalOpen(true);
      }
    });
  }

  if (closeAgeDemo) {
    closeAgeDemo.addEventListener("click", () => setModalOpen(false));
  }

  if (ageDemoModal) {
    ageDemoModal.addEventListener("click", (event) => {
      if (event.target === ageDemoModal) setModalOpen(false);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleMenu(false);
      setModalOpen(false);
    }
  });

  if (dobInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dobInput.max = `${yyyy}-${mm}-${dd}`;
  }

  if (ageForm && dobInput) {
    ageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (ageError) ageError.textContent = "";

      if (!dobInput.value) {
        if (ageError) ageError.textContent = "Please select a date of birth.";
        return;
      }

      const [year, month, day] = dobInput.value.split("-").map(Number);
      const birthDate = new Date(year, month - 1, day);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      if (birthDate > today) {
        if (ageError) ageError.textContent = "Date of birth cannot be in the future.";
        yearsVal.textContent = "--";
        monthsVal.textContent = "--";
        daysVal.textContent = "--";
        return;
      }

      let years = today.getFullYear() - birthDate.getFullYear();
      let months = today.getMonth() - birthDate.getMonth();
      let days = today.getDate() - birthDate.getDate();

      if (days < 0) {
        months -= 1;
        const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += prevMonthDays;
      }

      if (months < 0) {
        years -= 1;
        months += 12;
      }

      yearsVal.textContent = String(years);
      monthsVal.textContent = String(months);
      daysVal.textContent = String(days);
    });
  }

  // 5. Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
