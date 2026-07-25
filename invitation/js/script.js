const typingText = document.getElementById('typing-text');
const words = ['STACK', 'CREATE', 'FILL', 'DESIGN', 'START'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function type() {
  if (!typingText) return;
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    // Delete character
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 80; // Speed up when deleting (reverted to original quick speed)
  } else {
    // Type character
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 150; // Normal typing speed (reverted to original quick speed)
  }

  // Word is fully typed
  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typingSpeed = 1500; // Pause at full word (reverted to original)
  } 
  // Word is fully deleted
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    if (wordIndex === words.length - 1) {
      const cursor = document.querySelector('.cursor');
      if (cursor) {
        setTimeout(() => {
          cursor.style.visibility = 'hidden';
        }, 3000); // Hide cursor after 3 blinks (3 seconds)
      }
      return; // Stop animation loop when the last word is fully deleted
    }
    wordIndex = (wordIndex + 1) % words.length; // Move to next word
    typingSpeed = 500; // Pause before typing next word (reverted to original)
  }

  setTimeout(type, typingSpeed);
}

// 스크롤 감지하여 카드 순차 등장시키는 효과
function initScrollReveal() {
  const cards = document.querySelectorAll('.card');
  if (cards.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  cards.forEach(card => {
    observer.observe(card);
  });
}

// 스크롤 시 최상단 히어로 섹션과 격자 배경을 자연스럽게 연하게(페이드아웃) 만들고 블러 처리하는 효과
function initHeroScrollParallax() {
  const hero = document.querySelector('.hero-section');
  const grid = document.querySelector('.grid-bg');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const fadeHeight = 800; // 스크롤 높이 기준 (천천히 흐려지도록 기준값 증가)
    
    let ratio = scrollTop / fadeHeight;
    if (ratio < 0) ratio = 0;
    if (ratio > 1) ratio = 1;
    
    // 아예 사라지지 않고 최소 투명도 0.4를 유지하도록 설정
    let opacity = 1 - (ratio * 0.6); 
    
    // 스크롤할수록 부드럽게 흐려지는(블러) 효과 추가 (최대 5px)
    let blurVal = ratio * 5;
    
    // 위로 부드럽게 시간차를 두고 올라가는 패러랙스 효과 (0.15 배속)
    let translate = scrollTop * 0.15;
    
    // 히어로 콘텐츠(텍스트/그래픽)에 적용
    hero.style.opacity = opacity;
    hero.style.filter = `blur(${blurVal}px)`;
    hero.style.transform = `translateY(${translate}px)`;
    
    // 100% 가로폭 격자 배경에 적용
    if (grid) {
      grid.style.opacity = opacity * 0.15;
      grid.style.filter = `blur(${blurVal}px)`;
      grid.style.transform = `translateY(${translate}px)`;
    }
  });
}

// 헤드라인 문장이 보일 때 타이핑 애니메이션을 시작하는 효과
function initHeadlineTypingReveal() {
  const headline = document.querySelector('.headline');
  if (!headline) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 화면에 충분히 올라와 보이기 시작하면 0.3초 대기 후 바로 타이핑 시작
        setTimeout(type, 300);
        observer.unobserve(entry.target); // 한 번만 실행
      }
    });
  }, {
    threshold: 0.5, // 문장이 50% 이상 완벽히 들어왔을 때
    rootMargin: '0px 0px -150px 0px' // 화면 하단에서 150px 이상 위로 스크롤되었을 때 시작 (시작 시점 늦춤)
  });

  observer.observe(headline);
}

// 격자 배경의 높이를 히어로 섹션 높이에 실시간으로 일치시키는 함수
function adjustGridHeight() {
  const hero = document.querySelector('.hero-section');
  const grid = document.querySelector('.grid-bg');
  if (hero && grid) {
    grid.style.height = `${hero.offsetHeight}px`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize scroll reveal
  initScrollReveal();
  // Initialize hero scroll parallax fade
  initHeroScrollParallax();
  // Initialize typing animation on scroll reveal
  initHeadlineTypingReveal();
  // Adjust grid height to match hero section
  adjustGridHeight();
  window.addEventListener('resize', adjustGridHeight);
});
