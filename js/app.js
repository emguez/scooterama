
let cart = new Cart();
let count = 0;
let menuOpen = false;
// Product card elements 
const productCard = document.querySelector('#productCard');
const productCardLeft = document.querySelector('#productCardLeft');
const productCardRight = document.querySelector('#productCardRight');

// ===========================
// Product data collection
// ===========================
const scooterProducts = [
  [
    0,
    'Scooterama Breeze 200',
    349.99,
    'Lightweight city scooter with a smooth deck and soft-grip handlebars, perfect for short urban commutes and weekend cruises.',
    'assets/images/scooter1.png'
  ],
  [
    1,
    'Scooterama NightRider X',
    499.99,
    'Sleek black frame with LED underglow and reflective accents, designed for late-night rides with extra style and visibility.',
    'assets/images/scooter2.png'
  ],
  [
    2,
    'Scooterama Coastline Pro',
    429.99,
    'Built for longer rides with upgraded wheels, a reinforced deck, and ergonomic grips that keep you comfortable all day.',
    'assets/images/scooter3.png'
  ],
  [
    3,
    'Scooterama Neon Glide',
    379.99,
    'Bright neon details and a responsive brake system make this scooter ideal for riders who want to stand out and stay in control.',
    'assets/images/scooter4.png'
  ],
  [
    4,
    'Scooterama EcoMotion E1',
    799.99,
    'Electric commuter scooter with a quiet motor, quick folding system, and enough range to cover your daily city routine.',
    'assets/images/scooter5.png'
  ],
  [
    5,
    'Scooterama Campus Cruiser',
    299.99,
    'Compact and easy to carry, perfect for students and office workers who need a quick way to move between buildings.',
    'assets/images/scooter6.png'
  ],
  [
    6,
    'Scooterama Skyline Air',
    459.99,
    'Features air-filled tires for a smoother ride on rough pavement, plus a wide deck for extra stability and comfort.',
    'assets/images/scooter7.png'
  ],
  [
    7,
    'Scooterama RetroWave',
    389.99,
    'Retro-inspired design with modern components, combining vintage colors and clean lines for a nostalgic but reliable ride.',
    'assets/images/scooter8.png'
  ]
];

// ===========================
// Build small product cards on page load
// ===========================

for (let r = 0; r < scooterProducts.length; r++) {
  // Outer div for each mini product card
  const productPreviewDiv = document.createElement('div');
  productPreviewDiv.classList.add('smallProduct');
  // When clicked, open the big product card for this index
  productPreviewDiv.setAttribute('onclick', `showCard(${r});`);

  // Product thumbnail image
  const productPreviewImg = document.createElement('img');
  productPreviewImg.src = scooterProducts[r][4];
  productPreviewImg.classList.add('smallPic');
  productPreviewDiv.appendChild(productPreviewImg);

  // Product name text
  const productDesc = document.createElement('p');
  productDesc.innerText = scooterProducts[r][1];
  productPreviewDiv.appendChild(productDesc);

  // Add the mini card to the #products container
  document.querySelector('#products').appendChild(productPreviewDiv);
}


// ===========================
// Navigation menu toggle
// ===========================

function toggleMenu() {
  // If the menu is closed, slide it in
  if (!menuOpen) {
    $('nav').animate(
      { right: 0 },
      320,
      'swing'
    );
    menuOpen = true;
  } else {
    // If the menu is open, slide it out
    $('nav').animate(
      { right: -226 },
      260,
      'swing'
    );
    menuOpen = false;
  }
}

// Close nav 
function closeNav() {
  $('nav').animate(
    { right: -226 },
    640,
    'swing'
  );
  menuOpen = false;
}


// ===========================
// Product card (big overlay)
// ===========================

// Show the product card for a given product index
function showCard(idx) {
  setProduct(idx);
  document.querySelector('#productCard').classList.add('show');

  // Slide the card down from the top
  $('#productCard').animate(
    { top: 0 },
    320,
    'swing'
  );

  // Show and fade in the dark overlay behind
  $('#lightbox').css({ visibility: 'visible', opacity: 1 });
}

// Hide the product card 
function hideCard() {
  $('#productCard').animate(
    { top: -1000 },
    220,
    'swing',
    function () {
      document.querySelector('#productCard').classList.remove('show');
    }
  );
  hideBox();
}

// Fill the left and right sides of the product card
function setProduct(idx) {
  // Clear any previous content
  productCardLeft.innerHTML = '';
  productCardRight.innerHTML = '';

  // Product image (left side)
  const prodImg = document.createElement('img');
  prodImg.src = scooterProducts[idx][4];
  prodImg.setAttribute('alt', scooterProducts[idx][1]);
  productCardLeft.appendChild(prodImg);

  // Product ID (right side, small span)
  const idSpan = document.createElement('span');
  idSpan.innerText = idx +1;
  productCardRight.appendChild(idSpan);
  

  // Product name (right side)
  const name = document.createElement('h1');
  name.innerText = scooterProducts[idx][1];
  productCardRight.appendChild(name);

  // Product price (right side)
  const price = document.createElement('h3');
  price.innerText = scooterProducts[idx][2];
  productCardRight.appendChild(price);

  // Product description (right side)
  const desc = document.createElement('p');
  desc.innerText = scooterProducts[idx][3];
  productCardRight.appendChild(desc);

  // Quantity input (right side)
  const qty = document.createElement('input');
  qty.setAttribute('type', 'text');
  qty.setAttribute('title', 'qty');
  qty.setAttribute('value', 0);
  qty.setAttribute('id', 'qtyInput'); 
  productCardRight.appendChild(qty);

  // "Add to Cart" button (right side)
  const cartBtn = document.createElement('input');
  cartBtn.setAttribute('type', 'button');
  cartBtn.setAttribute('id', idx);
  cartBtn.setAttribute('onclick', 'addItem(this.id);');
  cartBtn.setAttribute('value', 'Add to Cart NOW!');
  productCardRight.appendChild(cartBtn);

  // Ensure these two sides are inside the main card container
  productCard.appendChild(productCardLeft);
  productCard.appendChild(productCardRight);
}

// ===========
// Cart panel 
// ===========

// Slide cart panel up (visible)
function showCart() {
  $('#cartPanel').animate(
    { bottom: 0 },
    320,
    'swing'
  );
}

// Slide cart panel down (hidden)
function hideCart() {
  $('#cartPanel').animate(
    { bottom: -600 },
    220,
    'swing'
  );
}

// ===========================
// Lightbox overlay
// ===========================

// Hide the lightbox overlay
function hideBox() {
  $('#lightbox').css({ visibility: 'hidden', opacity: 0 });
}

// ===========================
// Add item to cart
// ===========================

function addItem(idx) {
  // Increase quantity shown in the product card input
  const qtyBox = document.querySelector('#qtyInput');
  if (qtyBox) {
    qtyBox.value = parseInt(qtyBox.value) + 1;
  }
  count++;
  // Create a new Item for this product
  const item = new Item(idx);

  // Add the Item to the cart collection
  cart.addItem(item);

  // Update cart icon count using the cart length
  document.querySelector('#cartCounter').innerText = cart.getCartCount();

  // Re-draw the cart panel contents
  cart.displayCart();
  writeToLocalStorage();
}

// =============
// LocalStorage
// =============

const cartItems = localStorage.getItem('cartItems');

if (cartItems) {
  // Parse the saved string into an array of IDs
  const savedItems = cartItems
    .split(';')          
    .map(v => v.trim())   
    .filter(v => v !== ''); 

  // Rebuild cart from saved IDs
  for (let i = 0; i < savedItems.length; i++) {
    const item = new Item(parseInt(savedItems[i]));
    cart.addItem(item);
  }

  // Display cart and update the counter
  cart.displayCart();
  document.querySelector('#cartCounter').innerText = cart.getCartCount();
}

// Write current cart contents to localStorage
function writeToLocalStorage() {
  const currentItems = cart.getCartItems(); 
  let itemData = '';

  for (let i = 0; i < currentItems.length; i++) {
    itemData += currentItems[i].getId() + ';';
  }

  localStorage.setItem('cartItems', itemData);
}


// Clear only the localStorage cart data
function clearCartItems() {
  localStorage.removeItem('cartItems');
}

// Clear the cart completely 
function clearCart() {
  // Reset the cart instance
  cart = new Cart();

  // Reset counter and update badge
  count = 0;
  document.querySelector('#cartCounter').innerText = count;

  // Update cart panel to show empty cart
  cart.displayCart();

  // Clear saved items from localStorage
  clearCartItems();
}
