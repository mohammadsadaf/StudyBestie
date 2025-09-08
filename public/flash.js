
(function () {
  const raw = document.getElementById('cards-data').textContent;
  /** @type {{q:string,a:string}[]} */
  const CARDS = JSON.parse(raw);

  const cardEl = document.getElementById('card');
  const qEl = document.getElementById('q');
  const aEl = document.getElementById('a');
  const progressEl = document.getElementById('progress');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  
  

  let index = 0;
  let flipped = false;

  function render() {
    const cur = CARDS[index] || { q: '—', a: '—' };
    qEl.textContent = cur.q || '—';
    aEl.textContent = cur.a || '—';
    progressEl.textContent = `Card ${index + 1} of ${CARDS.length}`;
    cardEl.classList.toggle('flipped', flipped);

    // bounds
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === CARDS.length - 1;
  }

  // Flip on click
  cardEl.addEventListener('click', () => {
    flipped = !flipped;
    cardEl.classList.toggle('flipped', flipped);
  });


  // Next: advance & reset flip to the question side
  nextBtn.addEventListener('click', () => {
    if (index < CARDS.length - 1) {
      index++;
      flipped = false;
      render();
      cardEl.focus();
    }
  });

  // Prev 
  prevBtn.addEventListener('click', () => {
    if (index > 0) {
      index--;
      flipped = false;
      render();
      cardEl.focus();
    }
  });

  render();
})();

