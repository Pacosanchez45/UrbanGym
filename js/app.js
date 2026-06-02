const languageButton = document.getElementById('switch-lang');

if (languageButton) {
  languageButton.addEventListener('click', () => {
    const current = window.location.pathname;
    const isEnglish = current.includes('index-en');
    const nextPage = isEnglish ? 'index.html' : 'index-en.html';
    const nextPath = current.replace(/index(?:-en)?\.html$/, nextPage);

    window.location.href = nextPath === current ? nextPage : nextPath;
  });
}

