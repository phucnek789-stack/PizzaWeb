// ==================== ĐỌC DỮ LIỆU TỪ URL (CHO TRACKING.HTML) ====================
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const urlName = params.get("name");
  const urlId = params.get("orderId");

  if (urlName && urlId) {
    localStorage.setItem("customerName", urlName);
    localStorage.setItem("orderId", urlId);
  }

  // Hiển thị trạng thái đơn hàng nếu đang ở Tracking.html
  const orderStatus = document.getElementById("orderStatus");
  if (orderStatus) {
    const customerName = localStorage.getItem("customerName");
    const orderId = localStorage.getItem("orderId");

    if (!customerName || !orderId) {
      orderStatus.textContent = "Trạng thái đơn hàng: Mã:###### - Tên khách hàng";
      const trackingSteps = document.querySelectorAll(".tracking-steps .step");
      trackingSteps.forEach(step => {
        step.classList.remove("done", "current");
      });
      trackingSteps[0].classList.add("done");
    } else {
      orderStatus.textContent = `Trạng thái đơn hàng: Mã:${orderId} - ${customerName}`;
    }
  }
});

// ==================== HIỂN THỊ ĐƠN HÀNG TỪ GIỎ ====================
function showOrderSummary() {
  const savedItems = JSON.parse(localStorage.getItem('orderItems')) || [];
  if (savedItems.length > 0 && document.getElementById("summaryText")) {
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked')?.value || "";
    const paymentMethod = document.getElementById("payment")?.value || "";

    let summaryText = "";
    if (deliveryMethod) summaryText += `Phương thức giao hàng: ${deliveryMethod}\n`;
    if (paymentMethod) summaryText += `Phương thức thanh toán: ${paymentMethod}\n\n`;

    const summary = savedItems
      .map(item => `${item.name} x${item.quantity} - ${(item.price * item.quantity).toLocaleString()}₫`)
      .join("\n");

    const total = savedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("summaryText").textContent =
      summaryText + summary + `\n\nTổng cộng: ${total.toLocaleString()}₫`;
  }
}

document.addEventListener("DOMContentLoaded", showOrderSummary);

// Cập nhật khi đổi phương thức giao hàng / thanh toán
document.querySelectorAll('input[name="delivery"]').forEach(radio => {
  radio.addEventListener('change', showOrderSummary);
});
document.getElementById("payment").addEventListener('change', showOrderSummary);

// ==================== CẬP NHẬT PHẦN TÓM TẮT ====================
function updateSummary() {
  const paymentMethod = document.getElementById("payment").value;
  const qrImage = document.getElementById("qrCode");
  const proofLabel = document.getElementById("proofLabel");
  const proofInput = document.getElementById("paymentProof");
  const previewProof = document.getElementById("previewProof");

  if (paymentMethod === "Chuyển khoản") {
    qrImage.style.display = "block";
    proofLabel.style.display = "block";
    document.getElementById("uploadBtn").style.display = "inline-block";
    proofInput.style.display = "none";
    previewProof.style.display = "none";
  } else {
    qrImage.style.display = "none";
    proofLabel.style.display = "none";
    document.getElementById("uploadBtn").style.display = "none";
    proofInput.style.display = "none";
    previewProof.style.display = "none";
  }
}

// ==================== KIỂM TRA SỐ ĐIỆN THOẠI & GỬI ĐƠN ====================
const orderForm = document.getElementById('orderForm');
const phoneInput = document.getElementById('phoneNum');
const phoneError = document.getElementById('phoneError');

if (phoneInput) {
  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    phoneError.style.display = phoneInput.value.length === 10 ? 'none' : 'block';
  });
}

if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phoneInput.value)) {
      phoneError.style.display = 'block';
      phoneInput.focus();
      return;
    }

    const nameInput = document.getElementById("name").value;
    const orderId = Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("customerName", nameInput);
    localStorage.setItem("orderId", orderId);
    localStorage.setItem("currentStep", 1);

    localStorage.removeItem('orderItems');
    localStorage.removeItem('cartData');

    // ✅ Chuyển sang Tracking.html kèm thông tin qua URL
    window.location.href = `Tracking.html?orderId=${orderId}&name=${encodeURIComponent(nameInput)}`;
  });
}

// ==================== FORM ĐÁNH GIÁ ====================
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = "ThanksForReview.html";
  });
}

//========================= ẢNH ==========================
const proofInput = document.getElementById("paymentProof");
if (proofInput) {
  proofInput.addEventListener("change", function () {
    const file = proofInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        document.getElementById("previewProof").src = e.target.result;
        document.getElementById("previewProof").style.display = "block";
        localStorage.setItem("paymentProof", e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
}
