const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
let index = 0;

function showSlide(i) {
  const width = images[0].clientWidth;
  slides.style.transform = `translateX(${-width * i}px)`;
}

function nextSlide() {
  index = (index + 1) % images.length;
  showSlide(index);
}

// Tự động chuyển ảnh mỗi 3 giây
setInterval(nextSlide, 3000);

// Khởi tạo slider ban đầu
showSlide(index);
