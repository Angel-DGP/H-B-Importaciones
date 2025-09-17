(function(){
  function getCategories(products){
    const set = new Set(products.map(p=>p.category || 'General'));
    return ['Todas', ...Array.from(set)];
  }

  function productStockClass(stock){
    if(stock <= 0) return 'out';
    if(stock <= 5) return 'low';
    return 'ok';
  }

  function renderCategories(categories){
    const wrap = document.getElementById('categories');
    if(!wrap) return;
    wrap.innerHTML = '';
    categories.forEach((cat, idx)=>{
      const chip = document.createElement('button');
      chip.className = 'chip' + (idx===0 ? ' active' : '');
      chip.textContent = cat;
      chip.addEventListener('click', ()=>{
        for(const el of wrap.querySelectorAll('.chip')) el.classList.remove('active');
        chip.classList.add('active');
        renderProducts(filterByCategory(StorageAPI.getProducts(), cat));
      });
      wrap.appendChild(chip);
    });
  }

  function filterByCategory(products, category){
    if(category==='Todas') return products;
    return products.filter(p=> (p.category||'General')===category);
  }

  function addToCart(productId){
    const products = StorageAPI.getProducts();
    const product = products.find(p=>p.id===productId);
    if(!product) return;
    const cart = StorageAPI.getCart();
    const existing = cart.find(i=>i.productId===productId);
    if(existing){ existing.quantity += 1; }
    else { cart.push({ productId, quantity:1 }); }
    StorageAPI.setCart(cart);
    updateCartHeader();
    alert('Producto agregado al carrito');
  }

  function renderProducts(products){
    const grid = document.getElementById('product-grid');
    if(!grid) return;
    grid.innerHTML = '';
    
    if(products.length === 0){
      grid.innerHTML = '<div style="text-align:center;padding:40px;color:#6b7280;grid-column:1/-1;"><h3>No se han encontrado productos que coincidan con tu selección.</h3><p>Intenta con otros términos de búsqueda o explora nuestras categorías.</p></div>';
      return;
    }
    
    products.forEach(p=>{
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-media"></div>
        <div class="card-body">
          <h3 class="card-title">${p.name}</h3>
          <div class="card-meta">
            <span class="price">${UI.formatPrice(p.price)}</span>
            <span class="stock ${productStockClass(p.stock)}">${p.stock>0?`Stock: ${p.stock}`:'Sin stock'}</span>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn brand block" ${p.stock>0?'':'disabled'}>Agregar al carrito</button>
        </div>`;
      card.querySelector('button').addEventListener('click', ()=> addToCart(p.id));
      grid.appendChild(card);
    });
  }

  function updateCartHeader(){
    const cart = StorageAPI.getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => {
      const product = StorageAPI.getProducts().find(p => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    
    const countEl = document.getElementById('cart-count');
    const totalEl = document.getElementById('cart-total');
    if(countEl) countEl.textContent = count;
    if(totalEl) totalEl.textContent = UI.formatPrice(total);
  }

  function setupSearch(){
    const searchInput = document.querySelector('.search input');
    if(!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('keypress', (e) => {
      if(e.key === 'Enter'){
        const query = e.target.value.trim();
        if(query){
          // Redirigir a la página de búsqueda
          const currentPath = window.location.pathname;
          if(currentPath.includes('/admin/')) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
          } else if(currentPath.includes('/distri/')) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
          } else if(currentPath.includes('/user/')) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
          }
        }
      }
    });
    
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        const query = e.target.value.toLowerCase().trim();
        const products = StorageAPI.getProducts();
        let filtered = products;
        
        if(query){
          filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) ||
            (p.description && p.description.toLowerCase().includes(query)) ||
            (p.category && p.category.toLowerCase().includes(query))
          );
        }
        
        renderProducts(filtered);
      }, 300);
    });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const products = StorageAPI.getProducts();
    renderCategories(getCategories(products));
    renderProducts(products);
    updateCartHeader();
    setupSearch();
  });
})();


