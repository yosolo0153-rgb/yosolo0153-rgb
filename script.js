  const pista = document.getElementById('pista');
  const paso = 320; // píxeles que avanza en cada clic

  document.querySelector('.flecha.izq').addEventListener('click', () => {
    pista.scrollBy({ left: -paso });
  });
  document.querySelector('.flecha.der').addEventListener('click', () => {
    pista.scrollBy({ left: paso });
  });
