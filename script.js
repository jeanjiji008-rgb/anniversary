const gift = document.getElementById('gift');
const hint = document.getElementById('hint');
const startPage = document.getElementById('start-page');
const album = document.getElementById('album');

// ตำแหน่งที่กล่องจะหนีไป [ซ้าย-ขวา, ขึ้น-ลง]
const positions = [
  ['-25vw', '-12vh'],
  ['25vw', '10vh'],
  ['-22vw', '12vh'],
  ['24vw', '-14vh'],
  ['0vw', '0vh']
];

// ข้อความตอนกดแต่ละครั้ง (แก้ได้ตามใจ)
const messages = [
  'ว้ายโดนหลอกก',
  'แน่จริงกด',
  'ว้ายยย',
  'เอาอีกๆ',
  'เก่งจังคุนน กดๆ'
];

let count = 0;
let opened = false;

gift.addEventListener('click', () => {
  if (count < positions.length) {
    const [x, y] = positions[count];
    gift.style.transform = `translate(${x}, ${y})`;
    hint.textContent = messages[count];
    count++;
  } else if (!opened) {
    opened = true;
    gift.classList.add('open');
    setTimeout(() => {
      startPage.classList.add('hidden');
      album.classList.remove('hidden');
    }, 1500);
  }
});
const photos = [
  { src: 'images/1.jpg', text: 'เป็นไงคุนนรูปนี้เชียงใหม่นะเว้ยย จำได้มั้ยย' },
  { src: 'images/2.jpg', text: 'สิงคโปร์จ่ะ' },
  { src: 'images/3.jpg', text: 'สิงคโปร์อีกแล้วว' },
  { src: 'images/4.jpg', text: 'สิงคโปร์อีกรูป' },
  { src: 'images/5.jpg', text: 'ปัจฉิมอะคุนน' },
  { src: 'images/6.jpg', text: 'เดินพาเหรดด ภุมใจในตัวแฟนมากก' },
  { src: 'images/7.jpg', text: 'ฟิลเตอร์แก้มอ้วน' },
  { src: 'images/8.jpg', text: 'photobooth จ่ะคุนน ผมยังสั้นอยู่' },
  { src: 'images/9.jpg', text: 'ล่าสุดดด' }
];
const card = document.getElementById('card');
const inner = document.querySelector('.card-inner');
const photo = document.getElementById('photo');
const message = document.getElementById('message');
const nextBtn = document.getElementById('next');
const left = document.getElementById('left');
const right = document.getElementById('right');

let current = 0;

function showCard() {
  // รีเซ็ตการ์ดให้หงายรูปทันที จะได้ไม่เห็นข้อความรูปถัดไป
  inner.style.transition = 'none';
  card.classList.remove('flipped');
  inner.offsetHeight;
  inner.style.transition = '';

  photo.src = photos[current].src;
  message.textContent = photos[current].text;
  nextBtn.classList.add('hidden');
}

card.addEventListener('click', () => {
  card.classList.toggle('flipped');
  nextBtn.classList.remove('hidden');
});


// ===== ปุ่มถัดไป =====
document.getElementById('next').addEventListener('click', () => {
  // ย่อรูปไปไว้ด้านข้าง
  const thumb = document.createElement('img');
  thumb.src = photos[current].src;
  const sideId = current < Math.ceil(photos.length / 2) ? 'left' : 'right';
  document.getElementById(sideId).appendChild(thumb);

  current++;

  if (current < photos.length) {
    // ยังมีรูปเหลือ ให้แสดงรูปถัดไป
    showCard();
  } else {
    // รูปหมดแล้ว ซ่อนอัลบั้ม แสดงจดหมาย
    document.getElementById('album').classList.add('hidden');
    document.getElementById('letter-page').classList.remove('hidden');
  }
});

showCard();
// ===== ซองจดหมาย =====
document.getElementById('envelope').addEventListener('click', () => {
  // เปิดฝาซอง
  document.getElementById('envelope').classList.add('open');
  // รอ 1.2 วินาที แล้วแสดงจดหมาย
  setTimeout(() => {
    document.getElementById('envelope-area').classList.add('hidden');
    document.getElementById('paper').classList.remove('hidden');
  }, 1200);
});