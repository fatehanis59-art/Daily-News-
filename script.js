window.addEventListener('DOMContentLoaded', () => {
  const currentDate = document.getElementById('currentDate');
  const date = new Date();
  const formatted = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (currentDate) {
    currentDate.textContent = formatted;
  }

  const alertButton = document.getElementById('alertButton');
  if (alertButton) {
    alertButton.addEventListener('click', () => {
      alert('Buddy, Daily News has just updated the top stories.');
    });
  }

  const banglaBalmButton = document.getElementById('banglaBalmButton');
  const balmModal = document.getElementById('banglaBalmModal');
  const closeBalmModal = document.getElementById('closeBalmModal');
  const confirmBalmButton = document.getElementById('confirmBalmButton');
  const balmBackdrop = balmModal?.querySelector('[data-modal-close]');

  const openBalmModal = () => {
    if (balmModal) {
      balmModal.classList.remove('hidden');
      balmModal.setAttribute('aria-hidden', 'false');
    }
  };

  const closeBalm = () => {
    if (balmModal) {
      balmModal.classList.add('hidden');
      balmModal.setAttribute('aria-hidden', 'true');
    }
  };

  banglaBalmButton?.addEventListener('click', openBalmModal);
  closeBalmModal?.addEventListener('click', closeBalm);
  confirmBalmButton?.addEventListener('click', closeBalm);
  balmBackdrop?.addEventListener('click', closeBalm);

  const openStoryPage = (element) => {
    const titleElement = element.querySelector('h1, h2, h3');
    const title = titleElement?.textContent?.trim() || 'Daily News';
    const sectionElement = element.closest('.section-row')?.querySelector('.section-header h2');
    const section = sectionElement?.textContent?.trim() || 'Daily News';
    const summaryElement = element.querySelector('p');
    const summary = summaryElement?.textContent?.trim() || 'A developing story from the newsroom.';

    const storyUrl = `article.html?title=${encodeURIComponent(title)}&summary=${encodeURIComponent(summary)}&section=${encodeURIComponent(section)}`;
    window.open(storyUrl, 'dailyNewsStory', 'width=980,height=760,scrollbars=yes,resizable=yes');
  };

  document.querySelectorAll('.story-card, .feature-card, .card').forEach((card) => {
    card.classList.add('is-clickable');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Open full story: ${card.querySelector('h1, h2, h3')?.textContent?.trim() || 'news story'}`);

    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) {
        return;
      }
      openStoryPage(card);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openStoryPage(card);
      }
    });
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeBalm();
    }
  });
});
