   
   const TAX_RATE = 0.0333333333; 
    const SHIPPING_FLAT = 0.00; 
    let cart = [
      {
        id: 'p1',
        name: 'Raw Black T-Shirt Lineup',
        price: 75.00,
        color: '',
        size: 'M',
        qty: 1,
        img: 'photo1.png' 
      },
      {
        id: 'p2',
        name: 'Essential Neutrals',
        price: 22.00,
        color: '',
        size: 'M',
        qty: 1,
        img: 'photo2.png' 
      }
    ];

    
    const money = v => '$' + v.toFixed(2);

    function calculateSummary() {
      const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
      const tax = +(subtotal * TAX_RATE);
      const shipping = subtotal > 0 ? SHIPPING_FLAT : 0;
      const total = subtotal + tax + shipping;
      return { subtotal, tax, shipping, total };
    }

    
    const cartListEl = document.getElementById('cart-list');
    const emptyNote = document.getElementById('empty-note');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
 

    function renderCart() {
      cartListEl.innerHTML = '';
      if (cart.length === 0) {
        emptyNote.classList.remove('hidden');
      } else {
        emptyNote.classList.add('hidden');
      }

      cart.forEach(item => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-4';

        li.innerHTML = `
          <img src="${item.img}" alt="${escapeHtml(item.name)}" class="w-16 h-16 object-cover rounded-md border" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="font-medium text-gray-800">${escapeHtml(item.name)}</div>
                <div class="text-xs text-gray-500 mt-1">Color: <span class="capitalize">${escapeHtml(item.color)}</span> — Size: ${escapeHtml(item.size)}</div>
              </div>
              <div class="text-right">
                <div class="text-sm font-medium">${money(item.price)}</div>
                <button data-id="${item.id}" class="text-xs text-gray-400 remove-btn mt-2 hover:text-red-600">Remove</button>
              </div>
            </div>

            <div class="mt-3 flex items-center gap-2">
              <div class="inline-flex items-center border rounded-md overflow-hidden">
                <button aria-label="Decrease quantity" data-id="${item.id}" class="qty-decrease px-3 py-1 text-sm">−</button>
                <div aria-live="polite" class="px-4 py-1 text-sm qty-value">${item.qty}</div>
                <button aria-label="Increase quantity" data-id="${item.id}" class="qty-increase px-3 py-1 text-sm">+</button>
              </div>
              <div class="text-sm text-gray-600 ml-4">Item total: <span class="font-medium">${money(item.price * item.qty)}</span></div>
            </div>
          </div>
        `;

        cartListEl.appendChild(li);
      });

      updateSummary();
      attachHandlers();
    }

 
    function attachHandlers() {
      

      document.querySelectorAll('.qty-increase').forEach(button => {
        button.onclick = () => {
          const id = button.getAttribute('data-id');
          changeQty(id, +1);
        };
      });

      

      document.querySelectorAll('.qty-decrease').forEach(button => {
        button.onclick = () => {
          const id = button.getAttribute('data-id');
          changeQty(id, -1);
        };
      });



      document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-id');
          removeItem(id);
        };
      });



      document.getElementById('checkout').onclick = () => {
        if (cart.length === 0) {
          alert('Your cart is empty.');
          return;
        }
        const sum = calculateSummary();
        alert('Demo checkout — Total: ' + money(sum.total));
      };
    }


    function changeQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty = Math.max(0, item.qty + delta);
  
      if (item.qty === 0) {
        
        const confirmed = confirm('Quantity is 0 — remove this item?');
        if (confirmed) {
          cart = cart.filter(i => i.id !== id);
        } else {
          item.qty = 1; 
        }
      }
      renderCart();
    }



    function removeItem(id) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      const confirmed = confirm(`Remove "${item.name}" from your cart?`);
      if (confirmed) {
        cart = cart.filter(i => i.id !== id);
        renderCart();
      }
    }

    function updateSummary() {
      const s = calculateSummary();
      subtotalEl.textContent = money(s.subtotal);
      taxEl.textContent = money(roundTo2(s.tax));
      shippingEl.textContent = s.shipping === 0 ? 'Free' : money(s.shipping);
      totalEl.textContent = money(roundTo2(s.total));
    }



    function roundTo2(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }



    renderCart();



    
    document.addEventListener('keydown', (e) => {
      const active = document.activeElement;
      if (!active) return;
      if (active.classList.contains('qty-decrease') || active.classList.contains('qty-increase') || active.classList.contains('qty-value')) {
        if (e.key === '+' || e.key === '=') active.click?.();
        if (e.key === '-' || e.key === '_') active.previousElementSibling?.click?.();
      }
    });