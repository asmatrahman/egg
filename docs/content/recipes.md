+++
title = "Recipes"
description = "Practical UI patterns composed purely from semantic HTML and egg primitives. Flip between Preview and Code on any recipe."
+++

{% demo(title="Split button", desc="Combine <code>[role=&quot;group&quot;][data-attached]</code> with <code>&lt;egg-dropdown&gt;</code> for secondary actions.") %}
<div role="group" data-attached>
  <button type="button" onclick="window.egg.toast.success('Saved')">Save</button>
  <egg-dropdown id="split-dropdown" align="end">
    <button type="button" data-variant="outline" data-size="icon" aria-label="More save options" style="border-start-start-radius: 0; border-end-start-radius: 0; margin-inline-start: -1px;">
      <svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div role="menu">
      <button type="button" role="menuitem" data-value="Save as draft">Save as draft</button>
      <button type="button" role="menuitem" data-value="Save &amp; publish">Save &amp; publish</button>
      <div role="separator"></div>
      <button type="button" role="menuitem" data-variant="destructive" data-value="Discard">Discard changes</button>
    </div>
  </egg-dropdown>
</div>
{% end %}

{% demo(title="Radio cards", desc="Wrap each option in a <code>&lt;label&gt;</code> so the whole card is selectable via <code>:has(input:checked)</code>.") %}
<fieldset data-plain>
  <legend>Billing cycle</legend>
  <div class="docs-radio-grid">
    <label class="docs-radio-card">
      <input type="radio" name="rc-plan">
      <strong>Monthly</strong>
      <small>$12 / mo</small>
    </label>
    <label class="docs-radio-card">
      <input type="radio" name="rc-plan" checked>
      <strong>Yearly</strong>
      <small>$96 / yr · save 33%</small>
    </label>
    <label class="docs-radio-card">
      <input type="radio" name="rc-plan">
      <strong>Lifetime</strong>
      <small>$299 once</small>
    </label>
  </div>
</fieldset>
{% end %}

{% demo(title="Stats cards", desc="Compose KPI metrics with compact cards, badges, and native <code>&lt;progress&gt;</code> bars.") %}
<div data-grid style="--col-min: 12rem;">
  <article data-size="sm">
    <div data-row style="justify-content: space-between;"><small>Revenue</small><mark data-badge data-variant="success">+12%</mark></div>
    <p class="docs-metric">$42,200</p>
    <progress value="74" max="100" aria-label="Revenue target"></progress>
  </article>
  <article data-size="sm">
    <div data-row style="justify-content: space-between;"><small>Completion</small><mark data-badge data-variant="warning">2%</mark></div>
    <p class="docs-metric">4.6%</p>
    <progress value="46" max="100" aria-label="Completion rate"></progress>
  </article>
  <article data-size="sm">
    <div data-row style="justify-content: space-between;"><small>Tickets</small><mark data-badge="secondary">14</mark></div>
    <p class="docs-metric">14</p>
    <progress value="22" max="100" aria-label="Queue load"></progress>
  </article>
</div>
{% end %}

{% demo(title="Copy-to-clipboard button", desc="Swap copy and check icons using the native <code>hidden</code> attribute.") %}
<div data-row>
  <button type="button" data-copy="https://asmatrahman.github.io/egg/" data-variant="outline" data-size="icon" aria-label="Copy URL">
    <svg data-icon data-icon-copy viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
    <svg data-icon data-icon-check hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>
  </button>
  <code data-muted>https://asmatrahman.github.io/egg/</code>
</div>
{% end %}

{% demo(title="Confirm before delete", desc="Native <code>&lt;dialog closedby=&quot;none&quot;&gt;</code> opened declaratively with <code>commandfor</code>.") %}
<div data-row>
  <button type="button" data-variant="destructive" command="show-modal" commandfor="alert-dialog">Delete project</button>
  <a href="../egg.min.css" download data-button data-variant="outline">Download egg.min.css</a>
</div>
{% end %}

<dialog id="alert-dialog" closedby="none" aria-labelledby="alert-dialog-title">
  <header>
    <h2 id="alert-dialog-title">Are you sure?</h2>
    <p>This cannot be undone. Clicking outside will not close this dialog.</p>
  </header>
  <footer>
    <button type="button" data-variant="outline" command="close" commandfor="alert-dialog">Cancel</button>
    <button type="button" id="confirm-delete" data-variant="destructive">Delete project</button>
  </footer>
</dialog>
