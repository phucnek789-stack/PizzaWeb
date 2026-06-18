const bannerImg = document.querySelector('.bannerimg');
const imgs = document.querySelectorAll('.bannerimg img');
const SLimg = imgs.length;
const left = document.querySelector('.prev');
const right = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let i = 0;
let eventchangeslide;

//  Tạo dot navigation
for (let j = 0; j < SLimg; j++) {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (j === 0) dot.classList.add('active');
  dot.dataset.index = j;
  dotsContainer.appendChild(dot);
}

//  Cập nhật dot active
const updateDots = () => {
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  dots[i].classList.add('active');
};

//  Chuyển đến slide
const moveToSlide = (index) => {
  const width = imgs[0].clientWidth;
  bannerImg.style.transform = `translateX(${-width * index}px)`;
  updateDots();
};

//  Slide tự động
const ChangeSlide = () => {
  i = (i + 1) % SLimg;
  moveToSlide(i);
};

//  Reset interval
const startSlide = () => {
  clearInterval(eventchangeslide);
  eventchangeslide = setInterval(ChangeSlide, 5000);
};

//  Nút trái
left.addEventListener('click', () => {
  startSlide();
  i = (i - 1 + SLimg) % SLimg;
  moveToSlide(i);
});

//  Nút phải
right.addEventListener('click', () => {
  startSlide();
  ChangeSlide();
});

//  Hover pause
bannerImg.addEventListener('mouseenter', () => {
  clearInterval(eventchangeslide);
});
bannerImg.addEventListener('mouseleave', () => {
  startSlide();
});

//  Dot click
dotsContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('dot')) {
    i = parseInt(e.target.dataset.index);
    moveToSlide(i);
    startSlide();
  }
});

//  Khởi động ban đầu
startSlide();
moveToSlide(i);
