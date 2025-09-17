(function(){
  const listEl = document.getElementById('cart-list');
  const clearBtn = document.getElementById('clear-cart');
  const confirmBtn = document.getElementById('confirm-order');

  if(!listEl) return;

  function expandCart(cart, products){
    return cart.map(item=>{
      const product = products.find(p=>p.id===item.productId);
      return { ...item, product };
    }).filter(x=>!!x.product);
  }

  function render(){
    const products = StorageAPI.getProducts();
    const cart = StorageAPI.getCart();
    const rows = expandCart(cart, products);
    if(rows.length===0){
      listEl.innerHTML = '<p style="color: var(--muted);">Tu carrito está vacío.</p>';
      confirmBtn.disabled = true;
      return;
    }
    confirmBtn.disabled = false;
    const total = rows.reduce((sum,r)=> sum + r.product.price * r.quantity, 0);
    listEl.innerHTML = rows.map(r=>`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;gap:12px;padding:16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
        <div style="flex:1;">
          <div style="font-weight:600;color:#374151;margin-bottom:4px;">${r.product.name}</div>
          <div style="color:#6b7280;font-size:14px;">${UI.formatPrice(r.product.price)} × 
            <input data-id="${r.product.id}" class="qty" type="number" min="1" value="${r.quantity}" style="width:60px;background:white;border:1px solid #d1d5db;border-radius:6px;color:#374151;padding:4px 6px;margin-left:6px;text-align:center;">
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="min-width:100px;text-align:right;color:#374151;font-weight:600;">${UI.formatPrice(r.product.price*r.quantity)}</div>
          <button class="btn icon" title="Eliminar" data-remove="${r.product.id}" style="background:#ef4444;border-color:#dc2626;color:white;width:32px;height:32px;">✕</button>
        </div>
      </div>
    `).join('') + `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb;">
        <div style="color:#6b7280;font-size:16px;">Total</div>
        <div style="font-weight:700;color:#374151;font-size:18px;">${UI.formatPrice(total)}</div>
      </div>`;

    listEl.querySelectorAll('.qty').forEach(inp=>{
      inp.addEventListener('change', ()=>{
        const id = inp.getAttribute('data-id');
        const qty = Math.max(1, parseInt(inp.value||'1',10));
        const cart = StorageAPI.getCart();
        const row = cart.find(i=>i.productId===id);
        if(row){ row.quantity = qty; StorageAPI.setCart(cart); render(); }
      });
    });
    listEl.querySelectorAll('[data-remove]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.getAttribute('data-remove');
        const cart = StorageAPI.getCart().filter(i=>i.productId!==id);
        StorageAPI.setCart(cart); render();
      });
    });
  }

  clearBtn.addEventListener('click', ()=>{ StorageAPI.setCart([]); render(); });

  function buildWhatsAppMessage(){
    const session = StorageAPI.getSession();
    const users = StorageAPI.getUsers();
    const distributor = users.find(u=>u.role==='distributor' && u.active!==false);
    const products = StorageAPI.getProducts();
    const rows = expandCart(StorageAPI.getCart(), products);
    const lines = [];
    lines.push('Hola, quiero confirmar mi pedido:');
    rows.forEach(r=>{
      lines.push(`• ${r.product.name} × ${r.quantity} — ${UI.formatPrice(r.product.price*r.quantity)}`);
    });
    const total = rows.reduce((s,r)=> s + r.product.price*r.quantity, 0);
    lines.push(`Total: ${UI.formatPrice(total)}`);
    if(session){ lines.push(`Cliente: ${session.name}`); }
    const text = encodeURIComponent(lines.join('\n'));
    const phone = distributor?.whatsapp ? distributor.whatsapp.replace(/[^+\d]/g,'') : '';
    const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    return url;
  }

  confirmBtn.addEventListener('click', ()=>{
    const cart = StorageAPI.getCart();
    if(cart.length===0){ alert('Tu carrito está vacío'); return; }
    const url = buildWhatsAppMessage();
    window.open(url, '_blank');
  });

  render();
})();


