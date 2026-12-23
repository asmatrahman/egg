import { positionFloating } from './base.js';

// Shared [data-tooltip] controller with warm skip-delay & accessible aria-describedby.
const OPEN_DELAY = 350;
const WARM_WINDOW = 600;

let tipEl = null;
let activeTrigger = null;
let openTimer = null;
let warmUntil = 0;

function ensureTooltip() {
  if (tipEl && tipEl.isConnected) return tipEl;
  tipEl = document.createElement('div');
  tipEl.id = 'egg-tooltip-el';
  tipEl.setAttribute('role', 'tooltip');
  tipEl.setAttribute('popover', 'manual');
  tipEl.setAttribute('data-egg-tooltip', '');
  document.body.appendChild(tipEl);
  return tipEl;
}

function showTip(trigger) {
  const text = trigger.getAttribute('data-tooltip');
  if (!text) return;

  const el = ensureTooltip();
  const isWarm = Date.now() < warmUntil;
  el.textContent = text;
  if (isWarm) el.setAttribute('data-instant', '');
  else el.removeAttribute('data-instant');

  if (activeTrigger && activeTrigger !== trigger) {
    activeTrigger.removeAttribute('aria-describedby');
  }
  activeTrigger = trigger;
  trigger.setAttribute('aria-describedby', el.id);

  if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) {
    el.showPopover();
  }
  positionFloating(trigger, el, {
    side: trigger.getAttribute('data-tooltip-side') || 'top',
    align: 'center',
    gap: 6,
  });
}

function hideTip() {
  clearTimeout(openTimer);
  openTimer = null;
  if (activeTrigger) {
    activeTrigger.removeAttribute('aria-describedby');
    warmUntil = Date.now() + WARM_WINDOW;
    activeTrigger = null;
  }
  if (tipEl && typeof tipEl.hidePopover === 'function' && tipEl.matches(':popover-open')) {
    tipEl.hidePopover();
  }
}

function scheduleTip(trigger) {
  clearTimeout(openTimer);
  const delay = Date.now() < warmUntil ? 0 : OPEN_DELAY;
  if (delay === 0) showTip(trigger);
  else openTimer = setTimeout(() => showTip(trigger), delay);
}

document.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'touch') return;
  const trigger = event.target.closest?.('[data-tooltip]');
  if (!trigger || trigger === activeTrigger) return;
  if (event.relatedTarget && trigger.contains(event.relatedTarget)) return;
  scheduleTip(trigger);
}, true);

document.addEventListener('pointerleave', (event) => {
  const trigger = event.target.closest?.('[data-tooltip]');
  if (!trigger) return;
  if (event.relatedTarget && trigger.contains(event.relatedTarget)) return;
  if (trigger === activeTrigger) hideTip();
  else {
    clearTimeout(openTimer);
    openTimer = null;
  }
}, true);

document.addEventListener('focusin', (event) => {
  const trigger = event.target.closest?.('[data-tooltip]');
  if (trigger && trigger.matches(':focus-visible')) showTip(trigger);
});

document.addEventListener('focusout', (event) => {
  if (activeTrigger && !activeTrigger.contains(event.relatedTarget)) hideTip();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && activeTrigger) hideTip();
});

window.addEventListener('scroll', () => {
  if (activeTrigger) hideTip();
}, { capture: true, passive: true });
