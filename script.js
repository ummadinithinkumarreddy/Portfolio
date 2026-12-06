(() => {
  "use strict";

  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const setMenuOpen = (open) => {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navMenu.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }

  if ("IntersectionObserver" in window && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const currentLink = Array.from(navLinks).find(
            (link) => link.getAttribute("href") === `#${entry.target.id}`
          );
          if (!currentLink) return;
          navLinks.forEach((link) => link.classList.toggle("active", link === currentLink));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));
  }

  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");
  const terminalCommands = {
    help: "Available commands: about, skills, projects, experience, contact, clear.",
    about: "I'm Ummadi Nithin Kumar Reddy, a 2026 Computer Science graduate focused on Java, object-oriented programming, and MySQL.",
    skills: "Java · OOP · SQL · MySQL · JavaScript · HTML · CSS · Bootstrap · React.js · Spring Boot · Git",
    projects: "European Travel Organization Database — a 10-table MySQL booking schema. Age Calculator — a responsive JavaScript date calculator. See the Projects section for details.",
    experience: "Full Stack Java Intern at ExcelR EdTech with APSCHE, May–July 2025. Built responsive pages and practiced MySQL CRUD workflows.",
    contact: "Email: nithinreddy8074@gmail.com · LinkedIn: linkedin.com/in/ummadi-nithin-kumar-reddy · GitHub: github.com/ummadinithinkumarreddy"
  };

  const runTerminalCommand = (rawCommand) => {
    if (!terminalOutput) return;
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      terminalOutput.replaceChildren();
      return;
    }

    const commandLine = document.createElement("p");
    commandLine.className = "terminal-command";
    commandLine.textContent = `nithin@portfolio:~$ ${rawCommand.trim()}`;
    terminalOutput.append(commandLine);

    const response = document.createElement("p");
    response.className = "terminal-response";
    response.textContent = Object.prototype.hasOwnProperty.call(terminalCommands, command)
      ? terminalCommands[command]
      : `Command not found: ${command}. Type "help" to see available commands.`;
    terminalOutput.append(response);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = "";
      terminalInput.focus();
    });

    document.querySelectorAll("[data-command]").forEach((button) => {
      button.addEventListener("click", () => {
        runTerminalCommand(button.getAttribute("data-command") || "");
        terminalInput.focus();
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
