const buttons = [...document.querySelectorAll('[data-mode]')];
const image = document.querySelector('#mode-image');
const fullImage = document.querySelector('#full-image');
const description = document.querySelector('#mode-description');
const languageLinks = document.querySelectorAll('[data-language]');
const sections = [...document.querySelectorAll('section[id]')];
const header = document.querySelector('.header');

function selectMode(button) {
  for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
  image.src = 'assets/' + button.dataset.mode + '.webp';
  image.alt = button.dataset.alt;
  fullImage.href = image.src;
  description.textContent = button.dataset.description;
}

function updateLanguageLinks() {
  const mode = document.querySelector('[data-mode][aria-pressed="true"]').dataset.mode;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const anchor = atEnd ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= header.offsetHeight + 20).at(-1);
  for (const link of languageLinks) {
    const url = new URL(link.href);
    if (mode === 'mixer') url.searchParams.delete('layout');
    else url.searchParams.set('layout', mode);
    url.hash = anchor?.id ?? '';
    link.href = url.href;
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    selectMode(button);
    updateLanguageLinks();
  });
}

const initialMode = new URLSearchParams(location.search).get('layout');
const initialButton = buttons.find(button => button.dataset.mode === initialMode);
if (initialButton) selectMode(initialButton);
updateLanguageLinks();
for (const link of languageLinks) {
  link.addEventListener('focus', updateLanguageLinks);
  link.addEventListener('pointerdown', updateLanguageLinks);
  link.addEventListener('click', updateLanguageLinks);
}
