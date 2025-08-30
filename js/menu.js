const menu = [
  {
    id: 'espresso',
    title: 'Espresso',
    price: '₹90',
    desc: 'Intense double shot of espresso. Sourced from local roasters.'
  },
  {
    id: 'cappuccino',
    title: 'Cappuccino',
    price: '₹150',
    desc: 'Velvety steamed milk with rich espresso.'
  },
  {
    id: 'filter-coffee',
    title: 'Filter Coffee',
    price: '₹120',
    desc: 'Traditional South Indian filter coffee - aromatic and strong.'
  },
  {
    id: 'avocado-toast',
    title: 'Avocado Toast',
    price: '₹220',
    desc: 'Smashed avocado on sourdough with chilli flakes and lemon.'
  },
  {
    id: 'masala-omelette',
    title: 'Masala Omelette',
    price: '₹180',
    desc: 'Fluffy omelette with onions, tomatoes, green chillies and spices.'
  },
  {
    id: 'paratha',
    title: 'Stuffed Paratha (Aloo)',
    price: '₹140',
    desc: 'Hand-rolled paratha served with curd and pickle.'
  },
  {
    id: 'biryani',
    title: 'Veg Biryani Bowl',
    price: '₹260',
    desc: 'Aromatic basmati rice with seasonal vegetables and raita.'
  },
  {
    id: 'brownie',
    title: 'Chocolate Brownie',
    price: '₹120',
    desc: 'Warm fudgy brownie with a scoop of vanilla ice cream.'
  }
]

function buildMenu() {
  const grid = document.getElementById('menuGrid')
  menu.forEach(item => {
    const card = document.createElement('div')
    card.className = 'menu-card'
    card.innerHTML = `
      <div class="title">${item.title}</div>
      <div class="desc">${item.desc}</div>
      <div class="price">${item.price}</div>
    `
    card.addEventListener('click', () => openModal(item))
    grid.appendChild(card)
  })
}

function openModal(item) {
  const modal = document.getElementById('modal')
  const body = document.getElementById('modalBody')
  body.innerHTML = `
    <h3>${item.title} <span style="float:right;color:#c85a3d">${item.price}</span></h3>
    <p>${item.desc}</p>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button id="addToOrder" class="btn primary">Add to Order</button>
      <button id="closeBtn" class="btn ghost">Close</button>
    </div>
  `
  modal.classList.remove('hidden')
  document.getElementById('modalClose').focus()

  document.getElementById('closeBtn').addEventListener('click', closeModal)
  document.getElementById('modalClose').addEventListener('click', closeModal)
  document.getElementById('addToOrder').addEventListener('click', () => {
    alert(`${item.title} added to order`)
    closeModal()
  })
}

function closeModal() {
  const modal = document.getElementById('modal')
  modal.classList.add('hidden')
}

document.addEventListener('DOMContentLoaded', () => {
  buildMenu()
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault()
    alert('Thanks! We will get back to you soon.')
    e.target.reset()
  })
})
