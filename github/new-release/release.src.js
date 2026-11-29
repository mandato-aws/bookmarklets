(async () => {
  /* 'confirm' asks before publishing, 'always' publishes immediately, 'never' only fills the form. */
  const PUBLISH = 'confirm';
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitFor = async (fn, timeout = 3000) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const v = fn();
      if (v) return v;
      await sleep(50);
    }
    return null;
  };
  const setValue = (el, value) => {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const visible = (el) => !!el && el.offsetParent !== null;
  /* Stop before publishing: a missing tag or title must never end in a published release. */
  const abort = (message) => {
    console.warn('Release bookmarklet: ' + message);
    alert('Release bookmarklet stopped, nothing was published.\n\n' + message + '\n\nGitHub\'s page may have changed; the script may need updating.');
  };
  const byText = (selector, re) =>
    [...document.querySelectorAll(selector)].find((el) => visible(el) && re.test(el.textContent));

  if (!/\/releases\/new\/?$/.test(location.pathname)) {
    alert('Open the New Release page of a repository first.');
    return;
  }

  const input = prompt('Version number (for example 0.1.2):');
  if (input === null) return;
  const version = input.trim().replace(/^v/i, '');
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    alert('"' + input + '" is not a valid version. Use three numbers such as 0.1.2.');
    return;
  }
  const tag = version;
  const releaseTitle = 'Release ' + version;

  /* Tag: use a plain text input if present, otherwise drive the tag picker and dialog. */
  const dialogInput = () => document.querySelector('[role="dialog"] input[aria-label="Tag name"]');
  const tagInput = document.querySelector('input[name="release[tag_name]"]');
  if (visible(tagInput)) {
    setValue(tagInput, tag);
  } else {
    const picker = byText('button, summary', /choose a tag|select tag|find or create|^\s*tag\b/i);
    if (picker) {
      picker.click();
      const findFilter = () =>
        [...document.querySelectorAll('input[type="text"], input[type="search"], input:not([type])')].find(
          (el) => visible(el) && el !== dialogInput() && /tag/i.test(el.placeholder + ' ' + (el.getAttribute('aria-label') || ''))
        );
      /* Either the dialog appears right away, or a filter list appears first. */
      await waitFor(() => dialogInput() || findFilter());
      if (!dialogInput()) {
        const filter = findFilter();
        if (filter) {
          filter.focus();
          setValue(filter, tag);
          const create = await waitFor(() =>
            byText('[role="option"], li, button, [role="menuitem"]', /create\s+(new\s+)?tag/i)
          );
          if (create) create.click();
          await waitFor(() => dialogInput());
        }
      }
      const field = dialogInput();
      if (field) {
        field.focus();
        setValue(field, tag);
        const dialog = field.closest('[role="dialog"]');
        const findSubmit = () =>
          [...dialog.querySelectorAll('button')].find((b) => /^\s*create\s*$/i.test(b.textContent));
        /* Wait for the dialog to finish validating (the button may be disabled meanwhile). */
        await sleep(300);
        await waitFor(() => {
          const b = findSubmit();
          return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true';
        }, 4000);
        const submit = findSubmit();
        if (submit) {
          submit.focus();
          ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach((type) =>
            submit.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }))
          );
        } else {
          console.warn('Release bookmarklet: could not find the Create button.');
        }
        /* Fallback: press Enter in the field if the dialog is still open. */
        await sleep(500);
        if (dialogInput()) {
          const f = dialogInput();
          f.focus();
          ['keydown', 'keypress', 'keyup'].forEach((type) =>
            f.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }))
          );
        }
        if (!(await waitFor(() => !dialogInput(), 3000))) {
          abort('the tag dialog did not close, so the tag was not created.');
          return;
        }
      } else {
        abort('could not find the tag name field.');
        return;
      }
    } else {
      abort('could not find the tag picker.');
      return;
    }
  }

  /* Release title. */
  const title = document.querySelector('input[name="release[name]"]');
  if (!title) {
    abort('could not find the title field.');
    return;
  }
  setValue(title, releaseTitle);

  /* Publish. */
  if (PUBLISH !== 'never') {
    const findPublish = () => byText('button', /^\s*publish release\s*$/i);
    const btn = await waitFor(() => {
      const b = findPublish();
      return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true' ? b : null;
    }, 4000);
    if (!btn) {
      console.warn('Release bookmarklet: the Publish release button was not found or is still disabled.');
      return;
    }
    if (PUBLISH === 'confirm' && !confirm('Publish release ' + version + ' now?')) return;
    btn.click();
  }
})();
