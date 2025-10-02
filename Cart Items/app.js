const sidebarHTML = `
  <div id="bams" style="position:fixed;top:0;right:0;width:300px;height:50%;background:#fff;box-shadow:-2px 0 8px rgba(0,0,0,0.2);z-index:1000;display:none;flex-direction:column;">
    <div style="padding:20px;">
      <button id="checkoutBtn" style="display:none;width:100%;background:#4caf50;color:#fff;padding:10px;border:none;border-radius:4px;margin-bottom:10px;cursor:pointer;">Go to Checkout</button>
      <h5 class="emmy">Your Cart</h5>
      <span class="mim">ITEMS:</span>
      <span class="item-count"></span>
      <br><br>
      <span class="mim">TOTAL:</span>
      <span class="money"></span>
    </div>
    <div class="owendu" style="padding:20px;border-top:1px solid #eee;cursor:pointer;">
      <span id="viewCartBtn">VIEW/MODIFY CART</span>
    </div>
  </div>
`;

document.body.insertAdjacentHTML('beforeend', sidebarHTML);

const bams = document.getElementById('bams');
const money = bams.querySelector('.money');
const itemCount = bams.querySelector('.item-count');
const viewCartBtn = document.getElementById('viewCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const container = document.getElementById('container');

let cart = [];

// Utility to get product info from card
function getProductInfo(card) {
  const img = card.querySelector('img').getAttribute('src');
  const alt = card.querySelector('img').getAttribute('alt');
  const name = card.querySelector('h3').innerText;
  const desc = card.querySelector('p').innerText;
  const price = parseFloat(card.querySelector('.price p').innerText.replace('£',''));
  return { img, alt, name, desc, price };
}

// Add event listeners to all Add To Cart buttons
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = btn.closest('.card');
    const product = getProductInfo(card);
    cart.push(product);
    updateSidebar();
    bams.style.display = 'flex';
  });
});

// Update sidebar items and total
function updateSidebar() {
  itemCount.innerText = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  money.innerText = `£${total.toFixed(2)}`;
}

let inCartView = false;

// Show cart items as cards when VIEW/MODIFY CART/BACK TO SHOP is clicked
viewCartBtn.addEventListener('click', function() {
  if (!inCartView) {
    // Switch to cart view
    bams.style.display = 'none';
    renderCartCards();
    viewCartBtn.innerText = 'BACK TO SHOP';
    inCartView = true;
  } else {
    // Switch back to shop view
    location.reload(); 
    viewCartBtn.innerText = 'VIEW/MODIFY CART';
    inCartView = false;
  }
});



// Render cart items as cards
function renderCartCards() {
  container.innerHTML = `<button id="backToShopBtn" style="background:#a27cff;color:#fff;padding:10px 20px;border:none;border-radius:4px;cursor:pointer; display:none">Back to Shop</button>
    </div>
    ${cart.length === 0 ? '<div style="padding:20px;">Your cart is empty.</div>' : cart.map((item, idx) => `
      <div class="card">
        <img src="${item.img}" alt="${item.alt}">
        <span class="card-content">
        <h3>Cart Item:</h3>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </span>
        <span class="price">
          <p>£${item.price.toFixed(2)}</p>
          <button class="remove-cart-btn" data-idx="${idx}" style="background: red; border: none; color: #fff;">Remove from Cart</button>
        </span>
      </div>
    `).join('')}
  `;
  // Back to shop button
  const backToShopBtn = document.getElementById('backToShopBtn');
  backToShopBtn.onclick = function () {
    renderShop();
  };
  // Remove from cart buttons
  document.querySelectorAll('.remove-cart-btn').forEach(btn => {
    btn.onclick = function() {
      const idx = parseInt(btn.getAttribute('data-idx'));
      cart.splice(idx, 1);
      updateSidebar();
      renderCartCards();
    };
  });
}

// Restore shop view
function renderShop() {
  location.reload(); 
}

// Show cart items as cards when VIEW/MODIFY CART is clicked
viewCartBtn.addEventListener('click', function() {
  bams.style.display = 'block';
  renderCartCards();
  checkoutBtn.style.display = cart.length > 0 ? 'block' : 'none';
  viewCartBtn.innerText = backToShopBtn ? 'BACK TO SHOP' : 'VIEW/MODIFY CART';
});

// Go to checkout button
checkoutBtn.addEventListener('click', function() {
  cart = [];
  updateSidebar();
  renderShop();
});

// Initial sidebar update
updateSidebar();