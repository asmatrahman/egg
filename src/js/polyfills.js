// egg — Tiny inline feature-detected fallbacks (zero external polyfills)

// 1. Invoker Commands fallback (command / commandfor on <button>)
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('button[commandfor]');
    if (!btn || btn.disabled) return;

    const id = btn.getAttribute('commandfor');
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    const command = btn.getAttribute('command') || 'toggle-popover';

    if (target instanceof HTMLDialogElement) {
      if (command === 'show-modal' && !target.open) target.showModal();
      else if (command === 'close' && target.open) target.close();
      else if (command === 'request-close' && target.open) {
        const cancelable = new Event('cancel', { cancelable: true });
        if (target.dispatchEvent(cancelable)) target.close();
      } else if (command === 'toggle') {
        target.open ? target.close() : target.showModal();
      }
      return;
    }

    if (target.hasAttribute('popover') && typeof target.showPopover === 'function') {
      if (command === 'show-popover') {
        if (!target.matches(':popover-open')) target.showPopover();
      } else if (command === 'hide-popover') {
        if (target.matches(':popover-open')) target.hidePopover();
      } else {
        target.togglePopover();
      }
    }
  });
}

// 2. Light-dismiss fallback for <dialog closedby="any">
if (!('closedBy' in HTMLDialogElement.prototype)) {
  let pressedOnBackdrop = null;

  const isOutside = (dialog, event) => {
    const r = dialog.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  };

  document.addEventListener('pointerdown', (event) => {
    pressedOnBackdrop =
      event.target instanceof HTMLDialogElement &&
      event.target.open &&
      event.target.getAttribute('closedby') === 'any' &&
      isOutside(event.target, event)
        ? event.target
        : null;
  });

  document.addEventListener('click', (event) => {
    if (
      pressedOnBackdrop &&
      event.target === pressedOnBackdrop &&
      pressedOnBackdrop.open &&
      isOutside(pressedOnBackdrop, event)
    ) {
      pressedOnBackdrop.close();
    }
    pressedOnBackdrop = null;
  });
}

// 3. Prevent touch backdrop taps from bleeding through to elements beneath <dialog>
document.addEventListener(
  'touchstart',
  (event) => {
    if (event.target instanceof HTMLDialogElement && event.target.open) {
      const r = event.target.getBoundingClientRect();
      const t = event.touches[0];
      if (!t) return;
      const outside = t.clientX < r.left || t.clientX > r.right || t.clientY < r.top || t.clientY > r.bottom;
      if (outside) {
        event.preventDefault();
        if (event.target.getAttribute('closedby') === 'any') event.target.close();
      }
    }
  },
  { passive: false }
);
