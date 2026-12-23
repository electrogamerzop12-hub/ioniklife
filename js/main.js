(() => {
  "use strict";

  // Safe localStorage helpers (won't throw in restricted browsers/private mode)
  const storage = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    },
  };

  // 1. Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Hero cinematic motion toggle
  const motionToggle = document.querySelector(".ionik-motion-toggle");
  const heroVisual = document.querySelector(".hero-visual");
  if (motionToggle && heroVisual) {
    motionToggle.addEventListener("click", () => {
      const paused = heroVisual.classList.toggle("motion-paused");
      motionToggle.setAttribute("aria-pressed", String(paused));
      motionToggle.textContent = paused ? "▶ Play motion" : "Ⅱ Pause motion";
    });
  }

  // 3. Open business enquiry panel when clicking "Explore a partnership"
  const partnerLink = document.querySelector(".partner-link");
  const enquiryPanel = document.querySelector("#enquiry-panel");
  if (partnerLink && enquiryPanel) {
    partnerLink.addEventListener("click", () => {
      enquiryPanel.open = true;
    });
  }

  // 4. Seven-day movement challenge (saved locally on device)
  const challengeBtn = document.querySelector("#challenge-start");
  const daysContainer = document.querySelector("#challenge-days");
  if (challengeBtn && daysContainer) {
    const checkboxes = daysContainer.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((box) => {
      box.checked = storage.get(`ionik-day-${box.dataset.day}`) === "1";
    });

    challengeBtn.addEventListener("click", () => {
      daysContainer.hidden = false;
      challengeBtn.textContent = "My seven-day challenge";
    });

    daysContainer.addEventListener("change", (event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement && target.matches('input[type="checkbox"]')) {
        storage.set(`ionik-day-${target.dataset.day}`, target.checked ? "1" : "0");
      }
    });
  }

  // 5. Sporting story draft (saved locally on device)
  const storyInput = document.querySelector("#story-draft");
  const saveStoryBtn = document.querySelector("#save-story");
  const savedStatus = document.querySelector("#story-saved");
  if (storyInput && saveStoryBtn && savedStatus) {
    storyInput.value = storage.get("ionik-story") || "";
    saveStoryBtn.addEventListener("click", () => {
      savedStatus.textContent = storage.set("ionik-story", storyInput.value)
        ? " Draft saved on this device."
        : " Storage unavailable; please copy your draft.";
    });
  }

  // 6. Business enquiry draft download (.txt)
  const enquiryForm = document.querySelector("#enquiry-form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(enquiryForm);
      const text = Array.from(data.entries())
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");

      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "IONIK-enquiry.txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
})();
