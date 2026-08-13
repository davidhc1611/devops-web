document.addEventListener('DOMContentLoaded', () => {
  fetch('http://localhost:3000/api/productos')
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById('product-list');
      list.innerHTML = '';
      data.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${p.nombre}</span> <strong>$${p.precio}</strong>`;
        list.appendChild(li);
      });
    })
    .catch(err => {
      console.error('Error conectando a la API:', err);
      document.getElementById('product-list').innerText = 'Error al conectar con la API';
    });
});