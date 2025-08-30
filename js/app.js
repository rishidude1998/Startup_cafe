// Simple cart and UI interactions
const cart = {}

function updateCartCount() {
  const count = Object.values(cart).reduce((s, it) => s + it.qty, 0)
  document.getElementById('cartCount').textContent = count
}

function formatRupee(n) {
  return `₹${n}`
}

function addToCart(item) {
  if (!cart[item.id]) cart[item.id] = { ...item, qty: 0 }
  cart[item.id].qty += 1
  updateCartCount()
  renderCart()
}

function removeFromCart(id) {
  if (!cart[id]) return
  cart[id].qty -= 1
  if (cart[id].qty <= 0) delete cart[id]
  updateCartCount()
  renderCart()
}

function clearCart() {
  for (const k of Object.keys(cart)) delete cart[k]
  updateCartCount()
  renderCart()
}

function cartTotal() {
  return Object.values(cart).reduce((s,it)=> s + (parseInt(it.price.replace(/[^0-9]/g,'')) * it.qty),0)
}

function renderCart(){
  const container = document.getElementById('cartItems')
  container.innerHTML = ''
  const keys = Object.keys(cart)
  if (keys.length===0) {
    container.innerHTML = '<p class="muted">Your cart is empty.</p>'
  } else {
    keys.forEach(id=>{
      const it = cart[id]
      const row = document.createElement('div')
      row.className = 'cart-row'
      row.innerHTML = `
        <div class="cart-row-title">${it.title}</div>
        <div class="cart-row-meta">${formatRupee(parseInt(it.price.replace(/[^0-9]/g,'')))} × ${it.qty}</div>
        <div class="cart-row-actions"><button class="btn ghost" data-remove="${id}">-</button></div>
      `
      container.appendChild(row)
    })
  }
  document.getElementById('cartTotal').textContent = formatRupee(cartTotal())
}

function openCart(){
  document.getElementById('cartPanel').classList.remove('hidden')
  document.getElementById('cartPanel').setAttribute('aria-hidden','false')
}
function closeCart(){
  document.getElementById('cartPanel').classList.add('hidden')
  document.getElementById('cartPanel').setAttribute('aria-hidden','true')
}

// wire up
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('cartToggle').addEventListener('click', openCart)
  document.getElementById('closeCart').addEventListener('click', closeCart)
  document.getElementById('clearCart').addEventListener('click', ()=>{
    clearCart()
  })
  document.getElementById('checkout').addEventListener('click', ()=>{
    if (Object.keys(cart).length===0) { alert('Cart is empty'); return }
    alert('Thanks! Your order has been placed. (Demo)')
    clearCart()
    closeCart()
  })

  // delegate remove buttons
  document.getElementById('cartItems').addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-remove]')
    if (!btn) return
    const id = btn.getAttribute('data-remove')
    removeFromCart(id)
  })

  // augment existing menu cards to show add button
  document.querySelectorAll('.menu-card').forEach((card, idx)=>{
    const title = card.querySelector('.title')?.textContent || `Item ${idx+1}`
    const price = card.querySelector('.price')?.textContent || '₹0'
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g,'-')
    const btn = document.createElement('button')
    btn.className = 'btn primary add-btn'
    btn.textContent = 'Add'
    btn.addEventListener('click',(e)=>{
      e.stopPropagation()
      addToCart({id, title, price})
    })
    card.appendChild(btn)
  })

  // show details modal still works via menu.js openModal
})
