/**
 * DEVELOPER STUDIO INTERACTIVE ENGINE
 * Sappa Srinivas Chakravarthi (Srinu)
 * Reg. No.: 246M5A0519 | BVC College of Engineering, Rajahmundry
 * Web Development Short-Term Internship (OTP Technologies Pvt. Ltd., Eluru & APSCHE)
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Professional Developer Console Diagnostics
  console.log(
    "%c[SRINU DEV STUDIO SYSTEM]%c Initialized successfully in Production Mode",
    "background: #047857; color: #ffffff; padding: 4px 10px; border-radius: 4px; font-weight: bold; font-family: monospace;",
    "color: #10b981; font-weight: bold; margin-left: 8px;"
  );
  console.log(
    "%c[Engineer]%c Sappa Srinivas Chakravarthi | Reg: 246M5A0519",
    "font-weight: bold; color: #06b6d4;",
    "color: #94a3b8;"
  );
  console.log(
    "%c[College]%c BVC College of Engineering, Palacharla - Rajahmundry (CSE Dept)",
    "font-weight: bold; color: #8b5cf6;",
    "color: #94a3b8;"
  );
  console.log(
    "%c[Internship]%c OTP Technologies Pvt. Ltd., Eluru & APSCHE | 120 Hours (Cert No: 15050)",
    "font-weight: bold; color: #f59e0b;",
    "color: #94a3b8;"
  );

  // 2. Theme Toggle (Dark / Light Mode)
  const btnThemeToggle = document.getElementById("btnThemeToggle");
  const currentTheme = localStorage.getItem("srinu_theme") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  if (btnThemeToggle) {
    btnThemeToggle.addEventListener("click", function () {
      const activeTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = activeTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("srinu_theme", nextTheme);
      updateThemeIcon(nextTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (btnThemeToggle) {
      btnThemeToggle.textContent = theme === "light" ? "🌙" : "☀️";
      btnThemeToggle.setAttribute("title", `Switch to ${theme === "light" ? "Dark" : "Light"} mode`);
    }
  }

  // 3. Mobile Navigation Drawer Toggle
  const navMobileToggle = document.getElementById("navMobileToggle");
  const navLinks = document.getElementById("navLinks");
  const navLinkItems = document.querySelectorAll(".nav-link");

  if (navMobileToggle && navLinks) {
    navMobileToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });

    navLinkItems.forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    });
  }

  // 4. Typewriter Effect
  const typewriterText = document.getElementById("typewriterText");
  const roles = [
    "Frontend Web Developer",
    "CSE Undergraduate @ BVC",
    "JavaScript & UI Craftsman",
    "Full-Stack Web Enthusiast"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typewriterText) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }
  typeEffect();

  // 5. Interactive Terminal Engine
  const terminalInput = document.getElementById("terminalInput");
  const terminalOutput = document.getElementById("terminalOutput");
  const quickCmdBtns = document.querySelectorAll(".btn-quick-cmd");
  const terminalTabs = document.querySelectorAll(".t-tab");

  const terminalCommands = {
    help: `Available CLI Commands:
  - whoami     : Display developer identity & roll number
  - skills     : List core engineering proficiencies
  - projects   : View highlighted web applications
  - cert       : View verified OTP Technologies internship certificate
  - contact    : Display email, phone, and direct channels
  - clear      : Clear the terminal output console`,

    whoami: `Sappa Srinivas Chakravarthi (Srinu)
Roll Number : 246M5A0519
Department  : Computer Science & Engineering (B.Tech 2023-2027)
Institution : BVC College of Engineering, Rajahmundry`,

    skills: `Technical Competencies:
  [Core Web]    HTML5 (Semantic), CSS3 (Grid/Flexbox), JavaScript (ES6+)
  [Modern UI]   Responsive Web Design, Mobile-First Layouts, Dark/Light Theming
  [Tools]       VS Code, Git/GitHub, Chrome DevTools, CLI Scripting
  [Status]      Ready for technical internship review & placement challenges`,

    projects: `Featured Project Directory:
  1. Student Portfolio Studio   - Dynamic dark cyber theme with terminal widget
  2. Campus Cart E-Commerce     - Front-end marketplace interface with dynamic cart
  3. TaskMaster Kanban Board    - Interactive sprint board with DOM drag/state`,

    cert: `INTERNSHIP VERIFICATION DETAILS:
  Organization : OTP Technologies Pvt. Ltd., Eluru
  In Collab    : APSCHE (AP State Council of Higher Education)
  Duration     : 120 Hours (20/05/2026 to 03/07/2026)
  Course       : Web Development
  Certificate  : Sr.No 15050 (Verified bonafide record)`,

    contact: `Reach Sappa Srinivas Chakravarthi:
  Email  : srinivas.sappa@bvc.edu.in
  College: BVC College of Engineering, Rajahmundry (Palacharla)
  Status : Open for Front-End Developer opportunities`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }

    const commandLine = document.createElement("div");
    commandLine.className = "terminal-line";
    commandLine.innerHTML = `<span class="t-prompt">srinu@bvc:~$</span> <span class="t-cmd">${escapeHtml(rawCmd)}</span>`;
    terminalOutput.appendChild(commandLine);

    const response = document.createElement("div");
    response.className = "terminal-output";
    if (terminalCommands[cmd]) {
      response.textContent = terminalCommands[cmd];
    } else {
      response.textContent = `bash: command not found: ${cmd}. Type 'help' to see valid commands.`;
    }
    terminalOutput.appendChild(response);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  if (terminalInput) {
    terminalInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        executeCommand(this.value);
        this.value = "";
      }
    });
  }

  quickCmdBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cmd = this.getAttribute("data-cmd");
      if (terminalInput) terminalInput.value = cmd;
      executeCommand(cmd);
      if (terminalInput) terminalInput.value = "";
    });
  });

  // Terminal Tab Switching
  terminalTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      terminalTabs.forEach(t => t.classList.remove("active"));
      this.classList.add("active");
      const target = this.getAttribute("data-tab");

      if (target === "terminal") {
        terminalOutput.innerHTML = `Welcome to Srinivas Chakravarthi's Interactive Terminal!\nType 'help' or click the buttons below to explore.\n`;
      } else if (target === "about") {
        terminalOutput.innerHTML = `{\n  "developer": "Sappa Srinivas Chakravarthi",\n  "roll_number": "246M5A0519",\n  "degree": "B.Tech CSE (2023-2027)",\n  "college": "BVC College of Engineering, Rajahmundry",\n  "internship": "OTP Technologies Pvt. Ltd., Eluru (120 Hours)"\n}`;
      } else if (target === "contact") {
        terminalOutput.innerHTML = `[LOG] Contact endpoints active.\n[EMAIL] srinivas.sappa@bvc.edu.in\n[LOCATION] Palacharla, Rajahmundry, Andhra Pradesh\n[STATUS] Ready for Review.`;
      }
    });
  });

  // 6. Interactive Skill Matrix Filters
  const skillFilterPills = document.querySelectorAll(".btn-filter-pill");
  const skillCards = document.querySelectorAll(".skill-matrix-card");

  skillFilterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      skillFilterPills.forEach(p => p.classList.remove("active"));
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");
      skillCards.forEach(function (card) {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 7. Profile Photo Upload, Preview & Vercel Persistence
  const srinuAvatarImg = document.getElementById("srinuAvatarImg");
  const srinuPhotoInput = document.getElementById("srinuPhotoInput");
  const btnUploadSrinuPhoto = document.getElementById("btnUploadSrinuPhoto");
  const btnResetSrinuPhoto = document.getElementById("btnResetSrinuPhoto");

  function showCyberToast(title, message, duration = 8000) {
    const existing = document.querySelector(".cyber-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "cyber-toast";
    toast.innerHTML = `<strong style="color:var(--accent-emerald);font-size:0.95rem;">${title}</strong><span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.5s ease";
      setTimeout(() => toast.remove(), 500);
    }, duration);
  }

  // Load saved photo from localStorage if present
  if (srinuAvatarImg) {
    const savedPhoto = localStorage.getItem("srinu_portfolio_photo_v1");
    if (savedPhoto) {
      srinuAvatarImg.src = savedPhoto;
      if (btnResetSrinuPhoto) btnResetSrinuPhoto.style.display = "inline-flex";
    }
  }

  if (btnUploadSrinuPhoto && srinuPhotoInput) {
    btnUploadSrinuPhoto.addEventListener("click", function () {
      srinuPhotoInput.click();
    });
  }

  if (srinuPhotoInput && srinuAvatarImg) {
    srinuPhotoInput.addEventListener("change", function (event) {
      const file = event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Please select an image file (PNG, JPG, or WEBP).");
        return;
      }

      const reader = new FileReader();
      reader.onload = function (e) {
        const dataUrl = e.target.result;
        srinuAvatarImg.src = dataUrl;

        try {
          localStorage.setItem("srinu_portfolio_photo_v1", dataUrl);
          if (btnResetSrinuPhoto) btnResetSrinuPhoto.style.display = "inline-flex";

          showCyberToast(
            "📷 Profile Photo Updated!",
            "Your photo is saved locally! To make it permanent on Vercel for all visitors online, save this image as <b>images/profile.jpg</b> in this folder before deploying."
          );
        } catch (err) {
          showCyberToast("📷 Photo Applied!", "Photo visible in current session.");
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (btnResetSrinuPhoto && srinuAvatarImg) {
    btnResetSrinuPhoto.addEventListener("click", function () {
      localStorage.removeItem("srinu_portfolio_photo_v1");
      srinuAvatarImg.src = "images/profile.jpg";
      btnResetSrinuPhoto.style.display = "none";
      if (srinuPhotoInput) srinuPhotoInput.value = "";
      showCyberToast("🔄 Reset Done", "Reverted to default profile photo.", 3000);
    });
  }

  // 8. Contact Form Console & Live Validation
  const srinuContactForm = document.getElementById("srinuContactForm");
  const liveAlertBanner = document.getElementById("liveAlertBanner");
  const alertText = document.getElementById("alertText");
  const messageInput = document.getElementById("srinuMsg");
  const charCountDisplay = document.getElementById("charCountDisplay");

  const btnSimulateError = document.getElementById("btnSimulateError");
  const btnSimulateSuccess = document.getElementById("btnSimulateSuccess");

  // Character counter
  if (messageInput && charCountDisplay) {
    messageInput.addEventListener("input", function () {
      const count = this.value.length;
      charCountDisplay.textContent = `${count}/300 characters`;
    });
  }

  function validateSrinuForm() {
    let isValid = true;
    const name = document.getElementById("srinuName");
    const email = document.getElementById("srinuEmail");
    const subject = document.getElementById("srinuSubject");
    const msg = document.getElementById("srinuMsg");

    // Name Validation
    if (!name.value.trim() || name.value.trim().length < 3) {
      setFieldError(name, "Name must be at least 3 characters");
      isValid = false;
    } else {
      setFieldSuccess(name);
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      setFieldError(email, "Please enter a valid email address");
      isValid = false;
    } else {
      setFieldSuccess(email);
    }

    // Subject Validation
    if (!subject.value.trim()) {
      setFieldError(subject, "Subject is required");
      isValid = false;
    } else {
      setFieldSuccess(subject);
    }

    // Message Validation
    if (!msg.value.trim() || msg.value.trim().length < 10) {
      setFieldError(msg, "Message must contain at least 10 characters");
      isValid = false;
    } else {
      setFieldSuccess(msg);
    }

    return isValid;
  }

  function setFieldError(inputEl, msg) {
    const parent = inputEl.closest(".form-field-group");
    parent.classList.remove("is-valid");
    parent.classList.add("is-invalid");
    const errorEl = parent.querySelector(".field-error-msg");
    if (errorEl) errorEl.textContent = `⚠️ ${msg}`;
  }

  function setFieldSuccess(inputEl) {
    const parent = inputEl.closest(".form-field-group");
    parent.classList.remove("is-invalid");
    parent.classList.add("is-valid");
  }

  function clearAllErrors() {
    document.querySelectorAll(".form-field-group").forEach(g => {
      g.classList.remove("is-invalid", "is-valid");
    });
    if (liveAlertBanner) liveAlertBanner.className = "live-alert-banner";
  }

  if (srinuContactForm) {
    srinuContactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const valid = validateSrinuForm();

      if (!valid) {
        liveAlertBanner.className = "live-alert-banner alert-error";
        alertText.textContent = "Validation Failed: Please fill in all required fields marked in red.";
      } else {
        liveAlertBanner.className = "live-alert-banner alert-success";
        alertText.textContent = "Message verified and recorded successfully for internship review demo.";
      }
    });
  }

  // Quick Simulation Buttons for Review Screenshots
  if (btnSimulateError) {
    btnSimulateError.addEventListener("click", function () {
      clearAllErrors();
      document.getElementById("srinuName").value = "";
      document.getElementById("srinuEmail").value = "invalid-email";
      document.getElementById("srinuSubject").value = "";
      document.getElementById("srinuMsg").value = "Too short";

      validateSrinuForm();
      liveAlertBanner.className = "live-alert-banner alert-error";
      alertText.textContent = "Validation Error: Required fields are incomplete or invalid.";
    });
  }

  if (btnSimulateSuccess) {
    btnSimulateSuccess.addEventListener("click", function () {
      clearAllErrors();
      document.getElementById("srinuName").value = "Sappa Srinivas Chakravarthi";
      document.getElementById("srinuEmail").value = "srinivas.sappa@bvc.edu.in";
      document.getElementById("srinuSubject").value = "B.Tech Internship Project Review";
      document.getElementById("srinuMsg").value = "The Student Portfolio Website and interactive terminal widget have been successfully tested with zero console errors.";

      ["srinuName", "srinuEmail", "srinuSubject", "srinuMsg"].forEach(id => {
        setFieldSuccess(document.getElementById(id));
      });

      liveAlertBanner.className = "live-alert-banner alert-success";
      alertText.textContent = "Success! Demonstration message recorded cleanly without errors.";
    });
  }
});
