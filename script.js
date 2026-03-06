const revealElements = document.querySelectorAll("[data-reveal]");

function initReveal() {
  if (!revealElements.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -48px 0px",
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function initMobileMenu() {
  const menuButton = document.querySelector("[data-menu-button]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  const mobileLinks = document.querySelectorAll("[data-mobile-link]");

  if (!menuButton || !mobileMenu) {
    return;
  }

  const toggleMenu = () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    mobileMenu.hidden = isExpanded;
    document.body.style.overflow = isExpanded ? "" : "hidden";
  };

  menuButton.addEventListener("click", toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
      document.body.style.overflow = "";
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      menuButton.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
      document.body.style.overflow = "";
    }
  });
}

function prefillProjectInquiry() {
  const params = new URLSearchParams(window.location.search);
  const project = params.get("project");
  const messageField = document.querySelector("#message");

  if (project && messageField && !messageField.value) {
    messageField.value = `I want a similar digital presence for my business based on the ${project} concept.`;
  }
}

function initPrefillButtons() {
  const buttons = document.querySelectorAll("[data-prefill]");
  const businessField = document.querySelector("#business");
  const messageField = document.querySelector("#message");

  if (!buttons.length || !messageField) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const projectName = button.getAttribute("data-prefill");

      if (projectName) {
        messageField.value = `I want a site like the ${projectName} concept for my business.`;
      }

      if (businessField && !businessField.value) {
        businessField.focus();
      } else {
        messageField.focus();
      }
    });
  });
}

function setFormStatus(statusElement, message, tone) {
  if (!statusElement) {
    return;
  }

  const palette = {
    default: "border-white/10 bg-white/[0.03] text-white/55",
    warning: "border-amber-400/30 bg-amber-400/10 text-amber-100",
    success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
    error: "border-rose-400/30 bg-rose-400/10 text-rose-100",
  };

  statusElement.className = `mt-4 rounded-2xl border px-4 py-3 text-sm ${palette[tone] || palette.default}`;
  statusElement.textContent = message;
}

function initLeadForm() {
  const form = document.querySelector("[data-lead-form]");
  const statusElement = document.querySelector("[data-form-status]");

  if (!form) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const honeypot = formData.get("company_website");

    if (typeof honeypot === "string" && honeypot.trim()) {
      return;
    }

    if (!window.upeshSupabase || !window.upeshSupabase.isReady()) {
      setFormStatus(
        statusElement,
        "Supabase is not configured yet. Add your project URL and anon key in supabase.js before collecting leads.",
        "warning"
      );
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const defaultButtonText = submitButton ? submitButton.textContent : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    setFormStatus(statusElement, "Sending your enquiry securely...", "default");

    try {
      const payload = {
        name: String(formData.get("name") || "").trim(),
        business: String(formData.get("business") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        message: String(formData.get("message") || "").trim(),
      };

      const client = window.upeshSupabase.getClient();
      const { error } = await client.from("leads").insert([payload]);

      if (error) {
        throw error;
      }

      form.reset();
      setFormStatus(
        statusElement,
        "Your enquiry is in. websitebuilderindarjeeling can follow up by email or WhatsApp within one business day.",
        "success"
      );
    } catch (error) {
      setFormStatus(
        statusElement,
        error?.message || "Something went wrong while saving your enquiry. Please try again.",
        "error"
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = defaultButtonText;
      }
    }
  });
}

function updateYear() {
  const yearElements = document.querySelectorAll("[data-current-year]");
  if (!yearElements.length) {
    return;
  }

  const year = String(new Date().getFullYear());
  yearElements.forEach((element) => {
    element.textContent = year;
  });
}

initReveal();
initMobileMenu();
prefillProjectInquiry();
initPrefillButtons();
initLeadForm();
updateYear();
