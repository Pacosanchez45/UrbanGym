document.getElementById('switch-lang').addEventListener('click', () => {
  const current = window.location.pathname;

  // Si estoy en la versión en inglés, voy a la española
  if (current.includes('index-en')) {
    window.location.href = current.replace('index-en', 'index');
  } else {
    // Si estoy en la española (index.html), voy a la inglesa
    window.location.href = current.replace('index', 'index-en');
  }
});

