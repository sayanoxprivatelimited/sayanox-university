(() => {
  const LANG_KEY = 'sxu_lang';
  const ONBOARDING_KEY = 'sxu_onboarding_done';

  const translations = {
    bn: {
      heroEyebrow: 'বিনামূল্যে শেখা, কৌতূহলের জন্য তৈরি',
      heroTitle: 'আপনার পরবর্তী<br><em>পদক্ষেপ নিন।</em>',
      heroDesc: 'মৌলিক ভিত্তি তৈরি করুন, নতুন প্রযুক্তি শিখুন এবং বাস্তব প্রজেক্টে দক্ষতা কাজে লাগান। নিজের গতিতে শিখুন।',
      heroCta: 'লার্নিং পাথ খুঁজুন <span>↗</span>',
      heroExplore: 'সব কোর্স দেখুন <span aria-hidden="true">↗</span>',
      coursesHeading: 'আপনার পরবর্তী <em>দক্ষতা</em><br>এখান থেকেই শুরু।',
      storiesHeading: '<em>সায়ন মাহাতা</em>-র উদ্যোগে<br>কৌতূহলী শিক্ষার্থীদের জন্য।',
      langBtn: '🌐 <span>EN</span>'
    },
    en: {
      heroEyebrow: 'FREE LEARNING, BUILT FOR CURIOSITY',
      heroTitle: 'Make your<br><em>next move.</em>',
      heroDesc: 'Build a foundation, explore new technologies, and put your skills to work. Learn at your own pace, one practical step at a time.',
      heroCta: 'Find your path <span>↗</span>',
      heroExplore: 'Explore all courses <span aria-hidden="true">↗</span>',
      coursesHeading: 'Your next <em>skill</em><br>starts right here.',
      storiesHeading: 'Built by <em>Sayan Mahata</em><br>for curious learners.',
      langBtn: '🌐 <span>BN</span>'
    }
  };

  function applyLanguage(lang) {
    const t = translations[lang] || translations.en;
    const langBtn = document.getElementById('langToggle');
    const heroEyebrow = document.querySelector('.hero-copy .eyebrow');
    const heroTitle = document.querySelector('.hero-copy h1');
    const heroDesc = document.querySelector('.hero-copy > p');
    const heroCta = document.querySelector('.hero-actions .button-lime');
    const heroExplore = document.querySelector('.hero-actions .text-link');
    const coursesHeading = document.querySelector('#courses .section-heading h2');
    const storiesHeading = document.querySelector('#stories-title');

    if (langBtn) langBtn.innerHTML = t.langBtn;
    if (heroEyebrow) heroEyebrow.innerHTML = `<span class="pulse"></span> ${t.heroEyebrow}`;
    if (heroTitle) heroTitle.innerHTML = t.heroTitle;
    if (heroDesc) heroDesc.textContent = t.heroDesc;
    if (heroCta) heroCta.innerHTML = t.heroCta;
    if (heroExplore) heroExplore.innerHTML = t.heroExplore;
    if (coursesHeading) coursesHeading.innerHTML = t.coursesHeading;
    if (storiesHeading) storiesHeading.innerHTML = t.storiesHeading;
    document.documentElement.setAttribute('data-lang', lang);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Language toggle
    const langBtn = document.getElementById('langToggle');
    let currentLang = localStorage.getItem(LANG_KEY) || 'en';
    if (currentLang === 'bn') applyLanguage('bn');

    if (langBtn) {
      langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'bn' : 'en';
        localStorage.setItem(LANG_KEY, currentLang);
        applyLanguage(currentLang);
      });
    }

    // 2. Onboarding tour banner
    const banner = document.getElementById('onboardingBanner');
    const dismissBtn = document.getElementById('dismissOnboarding');
    if (banner && localStorage.getItem(ONBOARDING_KEY) !== '1') {
      banner.hidden = false;
    }
    if (dismissBtn && banner) {
      dismissBtn.addEventListener('click', () => {
        banner.hidden = true;
        localStorage.setItem(ONBOARDING_KEY, '1');
      });
    }

    // 3. Difficulty filter
    const diffSelect = document.getElementById('difficultyFilter');
    if (diffSelect) {
      diffSelect.addEventListener('change', () => {
        const val = diffSelect.value;
        const cards = document.querySelectorAll('#courseGrid .course-card');
        cards.forEach((card) => {
          const text = (card.textContent || '').toLowerCase();
          if (val === 'all') {
            card.style.display = '';
          } else if (val === 'beginner') {
            card.style.display = text.includes('intermediate') || text.includes('advanced') ? 'none' : '';
          } else {
            card.style.display = text.includes(val) ? '' : 'none';
          }
        });
      });
    }

    // 4. Referral link copy
    const refBtn = document.getElementById('copyReferralBtn');
    const refStatus = document.getElementById('referralStatus');
    if (refBtn && refStatus) {
      refBtn.addEventListener('click', async () => {
        const url = `${window.location.origin}${window.location.pathname}?ref=learner`;
        try {
          await navigator.clipboard.writeText(url);
          refStatus.textContent = 'Referral link copied! Share it with a friend.';
        } catch {
          refStatus.textContent = `Share this link: ${url}`;
        }
      });
    }
  });
})();

(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
      window.addEventListener('scroll', () => {
        scrollBtn.hidden = window.scrollY < 450;
      }, { passive: true });
      scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });
})();

(() => {
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      const search = document.getElementById('searchInput');
      if (search) {
        e.preventDefault();
        search.focus();
        search.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
})();

(() => {
  document.addEventListener('DOMContentLoaded', () => {
    // Scroll progress bar
    const bar = document.getElementById('scrollProgressBar');
    if (bar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
        bar.style.width = `${pct}%`;
      }, { passive: true });
    }

    // Pomodoro study timer
    const display = document.getElementById('timerDisplay');
    const startBtn = document.getElementById('timerStartBtn');
    const resetBtn = document.getElementById('timerResetBtn');
    if (display && startBtn && resetBtn) {
      let seconds = 25 * 60;
      let timerId = null;
      const render = () => {
        const m = String(Math.floor(seconds / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        display.textContent = `${m}:${s}`;
      };
      startBtn.addEventListener('click', () => {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
          startBtn.textContent = 'Resume Focus';
        } else {
          startBtn.textContent = 'Pause';
          timerId = setInterval(() => {
            if (seconds > 0) {
              seconds -= 1;
              render();
            } else {
              clearInterval(timerId);
              timerId = null;
              startBtn.textContent = 'Done!';
            }
          }, 1000);
        }
      });
      resetBtn.addEventListener('click', () => {
        if (timerId) { clearInterval(timerId); timerId = null; }
        seconds = 25 * 60;
        render();
        startBtn.textContent = 'Start Focus';
      });
    }
  });
})();

// The daily coding challenge now lives in daily-challenge.js and rotates
// through a public question bank instead of showing one fixed question.

// PWA install UX + certificate celebration dismissal (no inline handlers).
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const installButton = document.getElementById('installApp');
    if (installButton) {
      let deferredPrompt = null;
      const setVisible = visible => { installButton.hidden = !visible; };
      window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; setVisible(true); });
      installButton.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        const promptEvent = deferredPrompt; deferredPrompt = null; setVisible(false);
        try { await promptEvent.prompt(); await promptEvent.userChoice; } catch { /* prompt dismissed or unavailable */ }
      });
      window.addEventListener('appinstalled', () => setVisible(false));
    }
    const dismiss = document.getElementById('dismissCelebration');
    if (dismiss) dismiss.addEventListener('click', () => { const banner = document.getElementById('certificateCelebration'); if (banner) banner.hidden = true; });
  });
})();
