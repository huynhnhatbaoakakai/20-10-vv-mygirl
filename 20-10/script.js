// 📌 Elements
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('openLetterBtn');
const closeBtn = document.getElementById('closeLetter');
const bgMusic = document.getElementById('bgMusic');
const letterText = document.getElementById('letterText');

// 📝 Tin nhắn ngẫu nhiên
const messages = [
  'Chúc em 20/10 thật ngọt ngào, rực rỡ và ngập tràn yêu thương 💕',
  'Em là lý do khiến mỗi ngày trở nên đặc biệt. Mãi bên anh nhé 🌸',
  'Chúc cô gái anh yêu luôn hạnh phúc và rạng ngời như bây giờ 💫',
  'Cảm ơn em đã ở đây, chúc em ngày 20/10 đầy kỷ niệm đáng nhớ 💌'
];

// 🌀 ẢNH BAY
const floatingContainer = document.getElementById('floatingImages');
const imgSources = ['image1.png', 'image2.jpg', 'image3.jpg', 'image4.jpg', 'image5.jpg'];

const floatingImgs = imgSources.map(src => {
  const img = document.createElement('img');
  img.src = src;
  img.classList.add('floating-img');
  floatingContainer.appendChild(img);
  return {
    el: img,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 2, // tốc độ ngẫu nhiên
    vy: (Math.random() - 0.5) * 2
  };
});


function animateFloating() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  floatingImgs.forEach(obj => {
    obj.x += obj.vx;
    obj.y += obj.vy;

    // đập tường
    if (obj.x <= 0 || obj.x >= w - 60) obj.vx *= -1;
    if (obj.y <= 0 || obj.y >= h - 60) obj.vy *= -1;

    obj.el.style.transform = `translate(${obj.x}px, ${obj.y}px)`;
  });

  requestAnimationFrame(animateFloating);
}
animateFloating();
// đổi hướng ngẫu nhiên định kỳ cho vui 🤪
setInterval(() => {
  floatingImgs.forEach(obj => {
    obj.vx += (Math.random() - 0.5) * 1;
    obj.vy += (Math.random() - 0.5) * 1;
    // giới hạn tốc độ để không bay quá nhanh
    obj.vx = Math.max(-2, Math.min(2, obj.vx));
    obj.vy = Math.max(-2, Math.min(2, obj.vy));
  });
}, 2000);
// ❤️ Tim bay
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (2 + Math.random() * 3) + 's';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

// 🔊 Nhạc fade in/out
function fadeVolume(audio, targetVolume, duration) {
  const step = (targetVolume - audio.volume) / (duration / 50);
  const interval = setInterval(() => {
    audio.volume = Math.min(Math.max(audio.volume + step, 0), 1);
    if ((step > 0 && audio.volume >= targetVolume) ||
        (step < 0 && audio.volume <= targetVolume)) {
      clearInterval(interval);
    }
  }, 50);
}

// 🎊 Confetti
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resize);
resize();

function rand(min, max) { return Math.random() * (max - min) + min; }

function make(n) {
  for (let i = 0; i < n; i++) {
    particles.push({
      x: rand(0, W),
      y: rand(-H, 0),
      r: rand(6, 12),
      vx: rand(-0.8, 0.8),
      vy: rand(1, 3),
      color: ['#FF69B4', '#FFB6C1', '#FF00FF'][Math.floor(Math.random() * 3)]
    });
  }
}
make(80);

function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.r, p.r * 0.6);
    if (p.y > H) {
      p.x = rand(0, W);
      p.y = rand(-H, 0);
    }
  }
  requestAnimationFrame(loop);
}
loop();

// 🧠 Event
openBtn.addEventListener('click', () => {
  letterText.textContent = messages[Math.floor(Math.random() * messages.length)];
  overlay.classList.add('show');

  bgMusic.currentTime = 0;
  bgMusic.volume = 0;
  bgMusic.play();
  fadeVolume(bgMusic, 0.7, 1500);

  for (let i = 0; i < 10; i++) {
    setTimeout(createHeart, i * 200);
  }
});

closeBtn.addEventListener('click', () => {
  overlay.classList.remove('show');
  fadeVolume(bgMusic, 0, 1000);
  setTimeout(() => bgMusic.pause(), 1000);
});

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.remove('show');
    fadeVolume(bgMusic, 0, 1000);
    setTimeout(() => bgMusic.pause(), 1000);
  }
});
