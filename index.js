fetch('index.json')
  .then(res => res.json())
  .then(data => {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';

    data.forEach(item => {
      
      const randomDate = new Date(
        2024 + Math.floor(Math.random() * 2), 
        Math.floor(Math.random() * 12),      
        Math.floor(Math.random() * 28) + 1   
      );
      const dateStr = randomDate.toISOString().split('T')[0]; 

      
      const randomViews = Math.floor(Math.random() * 3000) + 100; 

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" />
        <div class="title">${item.title}</div>
        <div class="info">
          <span>${dateStr}</span>
          <span>${randomViews} views</span>
        </div>
      `;
      gallery.appendChild(card);
    });
  });

document.querySelectorAll('.page').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.page').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});
