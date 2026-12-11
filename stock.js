fetch('stock.json?t=' + Date.now(), { cache: 'no-store' })
  .then(res => res.json())
  .then(items => {
    document.querySelectorAll('main .buy').forEach((button, i) => {
      if (items[i] && !items[i].inStock) {
        button.disabled = true;
        button.textContent = 'Out of stock';
        button.style.opacity = '0.45';
        button.style.cursor = 'not-allowed';
      }
    });
  });
