(() => {
  const selectors = {
    dialog: "#contactDialog",
    form: "#contactForm",
    closeButton: ".dialog-close",
    dialogOpen: "[data-dialog-open]",
    formStatus: "[data-form-status]",
  };

  const messages = {
    sending: "Envoi en cours...",
    error: "Erreur pendant l'envoi. Veuillez reessayer dans quelques instants.",
  };

  const getThanksUrl = (form) => {
    const page = form.dataset.thanksPage || "./merci.html";
    return new URL(page, window.location.href).href;
  };

  function setFormState(form, isSending) {
    const submitButton = form.querySelector("button[type='submit']");
    const status = form.querySelector(selectors.formStatus);

    submitButton?.toggleAttribute("disabled", isSending);
    status?.classList.remove("is-error");

    if (status) {
      status.textContent = isSending ? messages.sending : "";
    }
  }

  function showFormError(form) {
    const status = form.querySelector(selectors.formStatus);

    status?.classList.add("is-error");
    if (status) {
      status.textContent = messages.error;
    }
  }

  function initContactForm() {
    const form = document.querySelector(selectors.form);

    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      setFormState(form, true);

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("FormSubmit request failed.");
        }

        form.reset();
        window.location.href = getThanksUrl(form);
      } catch (error) {
        setFormState(form, false);
        showFormError(form);
      }
    });
  }

  function initDialog() {
    const dialog = document.querySelector(selectors.dialog);
    if (!dialog) return;

    const closeButton = dialog.querySelector(selectors.closeButton);
    let lastFocusedElement = null;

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
      const opener = event.target.closest(selectors.dialogOpen);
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
  }

  initContactForm();
  initDialog();
})();
