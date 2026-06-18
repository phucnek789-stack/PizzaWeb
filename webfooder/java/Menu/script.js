// // Khi làm mới trang (reload), giỏ hàng sẽ trống
// window.addEventListener('load', () => {
//   localStorage.removeItem('cartData');
//   localStorage.removeItem('orderItems');
// });

// Lấy giỏ hàng từ localStorage (nếu có)
const cart = JSON.parse(localStorage.getItem('cartData')) || [];

let selectedProduct = {
  name: '',
  price: 0,
  image: '',
  quantity: 1,
  description: ''
};

// Lưu giỏ hàng vào localStorage
function saveCart() {
  localStorage.setItem('cartData', JSON.stringify(cart));
}

// Mở popup đặt hàng
function openModal(name, price, image, description) {
  selectedProduct = { name, price, image, quantity: 1, description };
  document.getElementById('modal-img').src = image;
  document.getElementById('modal-name').textContent = name;
  document.getElementById('modal-price').textContent = `Giá: ${price.toLocaleString()}₫`;
  document.getElementById('modal-desc').textContent = description;
  document.getElementById('quantity').textContent = '1';
  document.getElementById('product-modal').classList.remove('hidden');
}

// Đóng popup
function closeModal() {
  document.getElementById('product-modal').classList.add('hidden');
}

// Tăng/giảm số lượng
function changeQuantity(delta) {
  let newQty = selectedProduct.quantity + delta;
  if (newQty < 1) newQty = 1;
  selectedProduct.quantity = newQty;
  document.getElementById('quantity').textContent = newQty;
}

// Xác nhận thêm vào giỏ hàng
document.getElementById('confirm-add-btn').addEventListener('click', () => {
  const existing = cart.find(item => item.name === selectedProduct.name);
  if (existing) {
    existing.quantity += selectedProduct.quantity;
  } else {
    cart.push({ ...selectedProduct });
  }
  saveCart(); // Lưu vào localStorage
  renderCart();
  closeModal();
});

// Hiển thị giỏ hàng
function renderCart() {
  const cartEl = document.querySelector('.cart');
  cartEl.innerHTML = '<h2>🛒 Giỏ hàng</h2>';

  if (cart.length === 0) {
    cartEl.innerHTML += `
  <p class="total"><strong>Tổng cộng: ${total.toLocaleString()}₫</strong></p>
  <button class="clear-btn" onclick="clearCart()">🗑️ Xóa toàn bộ giỏ hàng</button>
  <button class="checkout-btn" onclick="checkout()">💳 Thanh toán</button>
`;

    return;
  }

  const list = document.createElement('div');
  list.className = 'cart-items';
  let total = 0;

  cart.forEach((item, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h4>${item.name} x${item.quantity}</h4>
        <p>${(item.price * item.quantity).toLocaleString()}₫</p>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">🗑️</button>
    `;

    list.appendChild(itemDiv);
    total += item.price * item.quantity;
  });

  cartEl.appendChild(list);

  cartEl.innerHTML += `
    <p class="total"><strong>Tổng cộng: ${total.toLocaleString()}₫</strong></p>
    <button class="clear-btn" onclick="clearCart()">🗑️ Xóa toàn bộ giỏ hàng</button>
    <button class="checkout-btn" onclick="checkout()">💳 Thanh toán</button>
  `;
}

// Xóa 1 sản phẩm
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// Xóa toàn bộ
function clearCart() {
  cart.length = 0;
  saveCart();
  renderCart();
}

// Thanh toán
function checkout() {
  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }
  localStorage.setItem('orderItems', JSON.stringify(cart));
  window.location.href = "../../website/Order/Order.html";
}

// Khi tải trang, hiển thị lại giỏ hàng
renderCart();
