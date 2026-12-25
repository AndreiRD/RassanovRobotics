/* Rassanov Robotics v0.5 – optional Yandex Metrica, counter 115713037. */
(() => {
  'use strict';
  const ID = 115713037;
  const KEY = 'rr.analytics-consent.v1';
  const banner = document.getElementById('analytics-consent');
  const settings = document.getElementById('analytics-settings');
  const accept = document.getElementById('analytics-accept');
  const decline = document.getElementById('analytics-decline');
  if (!banner || !settings || !accept || !decline) return;

  let started = false;
  let openedFromSettings = false;

  function readConsent() {
    try {
      const value = window.localStorage.getItem(KEY);
      if (value === 'yes' || value === 'no') return value;
    } catch (_) {}
    try {
      const value = window.sessionStorage.getItem(KEY);
      if (value === 'yes' || value === 'no') return value;
    } catch (_) {}
    return null;
  }

  function writeConsent(value) {
    try {
      window.localStorage.setItem(KEY, value);
      return;
    } catch (_) {}
    try { window.sessionStorage.setItem(KEY, value); } catch (_) {}
  }

  function goal(name) {
    if (!started || typeof window.ym !== 'function') return;
    try { window.ym(ID, 'reachGoal', name); } catch (_) {}
  }

  function observeForm() {
    const form = document.getElementById('lead-form');
    if (!form || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
        goal('form_visible');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(form);
  }

  function startMetrica() {
    if (started) return;
    // Do not register visits from local file previews.
    if (!/^https?:$/.test(location.protocol)) return;
    started = true;
    // Official counter loader, deferred until analytics is permitted.
    (function(m,e,t,r,i,k,a) {
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (let j=0;j<document.scripts.length;j++) {
        if (document.scripts[j].src === r) return;
      }
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];
      k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115713037','ym');

    window.ym(ID, 'init', {
      ssr: true,
      clickmap: true,
      referrer: document.referrer,
      url: location.href,
      accurateTrackBounce: true,
      trackLinks: true,
      webvisor: false
    });
    observeForm();
  }

  function dismiss() {
    banner.hidden = true;
    if (openedFromSettings) settings.focus();
    openedFromSettings = false;
  }

  function choose(value) {
    writeConsent(value);
    if (value === 'yes') {
      dismiss();
      startMetrica();
    } else {
      dismiss();
      // A loaded third-party tag may continue working in the current document.
      // Reload with consent disabled so the tag is not initialized again.
      if (started) {
        started = false;
        location.reload();
      }
    }
  }

  document.addEventListener('click', event => {
    const target = event.target.closest?.('[data-analytics-goal]');
    if (target) goal(target.dataset.analyticsGoal);
  }, { capture: true });

  accept.addEventListener('click', () => choose('yes'));
  decline.addEventListener('click', () => choose('no'));
  settings.addEventListener('click', () => {
    openedFromSettings = true;
    banner.hidden = false;
    accept.focus();
  });
  settings.hidden = false;

  const saved = readConsent();
  if (saved === 'yes') startMetrica();
  else if (saved !== 'no') banner.hidden = false;

  // Synchronize refusal in another tab and on back/forward-cache restoration.
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    const current = readConsent();
    if (started && current !== 'yes') {
      started = false;
      location.reload();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && started && readConsent() !== 'yes') {
      started = false;
      location.reload();
    }
  });
})();
