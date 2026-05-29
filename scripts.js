let player;
let isPlaying = false;

function onYouTubeIframeAPIReady() {
  player = new YT.Player('youtubePlayer', {
    height: '0',
    width: '0',
    videoId: 'HrnrqYxYrbk',
    playerVars: {
      autoplay: 0,
      loop: 1,
      playlist: 'HrnrqYxYrbk',
      controls: 0,
      disablekb: 1
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  });
}

function onPlayerReady(event) {}

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    isPlaying = true;
    document.getElementById('musicBtn').classList.add('playing');
    document.getElementById('musicIcon').className = 'fas fa-pause';
  } else {
    isPlaying = false;
    document.getElementById('musicBtn').classList.remove('playing');
    document.getElementById('musicIcon').className = 'fas fa-music';
  }
}

function toggleMusic() {
  if (!player) return;
  if (isPlaying) {
    player.pauseVideo();
  } else {
    player.playVideo();
  }
}

function showMessage() {
  const msg = document.getElementById('message');
  msg.classList.toggle('hidden');
  msg.scrollIntoView({ behavior: 'smooth' });
}

(function createFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['❤️', '💖', '💗', '💕', '💘', '💝', '💞', '💓'];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('div');
    el.className = 'heart-float';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.fontSize = (10 + Math.random() * 30) + 'px';
    el.style.animationDuration = (10 + Math.random() * 15) + 's';
    el.style.animationDelay = (Math.random() * 15) + 's';
    container.appendChild(el);
  }
})();

(function fadeInOnScroll() {
  const elements = document.querySelectorAll(
    '.section-title, .love-letter, .gallery-item, .reason-card, .countdown-content'
  );
  elements.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
})();

var tag = document.createElement('script');
tag.src = 'https://www.youtube.com/iframe_api';
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
