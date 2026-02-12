
class Cart {
  constructor() {
    this.items = [];           
  }

  // Adds a new item object into the cart
  addItem(item) {
    this.items.push(item);
  }

  // Returns how many items are in the cart
  getCartCount() {
    return this.items.length;
  }

  // Returns the full list/array of cart items
  getCartItems() {
    return this.items;
  }

  // Builds and displays the cart panel UI at the bottom of the screen
  displayCart() {
    this.total = 0;  
    let cartPanel = document.querySelector('#cartPanel');
    cartPanel.innerHTML = '';   

    // Add "Clear Cart" button at the top
    let clearCartBtn = document.createElement('button');
    clearCartBtn.type = 'button';
    clearCartBtn.innerText = 'Clear cart items';
    clearCartBtn.setAttribute('onclick', 'clearCart();');
    cartPanel.appendChild(clearCartBtn);

    // Add the close (“X”) button for hiding the cart panel
    let closeIcon = document.createElement('div');
    closeIcon.classList.add('closeIcon');
    closeIcon.setAttribute('onclick', 'hideCart();');
    closeIcon.innerText = 'X';
    cartPanel.appendChild(closeIcon);

    // Loop through each item in the cart and build a line item
    for (let r = 0; r < this.items.length; r++) {

      let lineItem = document.createElement('div');
      lineItem.classList.add('lineItem');

      // Add product name
      let prodName = document.createElement('div');
      prodName.classList.add('nameItem');
      prodName.innerHTML = `<h2>${scooterProducts[this.items[r].getId()][1]}</h2>`;
      lineItem.appendChild(prodName);

      // Add product price
      let prodPrice = document.createElement('div');
      prodPrice.classList.add('priceItem');
      prodPrice.innerHTML = `<h2>$${scooterProducts[this.items[r].getId()][2]}</h2>`;
      lineItem.appendChild(prodPrice);

      // Add product price to the running cart total
      this.total += scooterProducts[this.items[r].getId()][2];

      // Add the entire line item to the cart panel
      cartPanel.appendChild(lineItem);
    }

    // Add a bottom section showing the cart total
    let cartTotal = document.createElement('div');
    cartTotal.classList.add('totalItem');
    cartTotal.innerHTML = `<h1>$${this.total.toFixed(2)}</h1>`;
    cartPanel.appendChild(cartTotal);
  }
}
