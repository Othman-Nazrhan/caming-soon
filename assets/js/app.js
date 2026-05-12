(() => {
  const dialog = document.querySelector("#contactDialog");
  const contactForm = document.querySelector("#contactForm");
  const closeButton = dialog?.querySelector(".dialog-close");
  let lastFocusedElement = null;

  function redirectToThanksPage() {
    window.location.href = new URL("merci.html", window.location.href).href;
  }

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector("button[type='submit']");
    const status = contactForm.querySelector("[data-form-status]");
    const formData = new FormData(contactForm);

    status?.classList.remove("is-error");
    if (status) status.textContent = "Envoi en cours...";
    submitButton?.setAttribute("disabled", "");

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("FormSubmit a refuse la demande.");
      }

      contactForm.reset();
      redirectToThanksPage();
    } catch (error) {
      status?.classList.add("is-error");
      if (status) {
        status.textContent = "Erreur pendant l'envoi. Veuillez reessayer dans quelques instants.";
      }
      submitButton?.removeAttribute("disabled");
    }
  });

  if (!dialog) return;

  function openDialog(fromEl) {
    lastFocusedElement = fromEl ?? document.activeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButton?.focus?.();
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
    lastFocusedElement?.focus?.();
  }

  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-dialog-open]");
    if (!opener) return;

    event.preventDefault();
    openDialog(opener);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog();
  });

  dialog.addEventListener("close", () => {
    lastFocusedElement?.focus?.();
  });
})();
