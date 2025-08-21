document.addEventListener('DOMContentLoaded', function () {
  const sliderTrack = document.getElementById('sliderTrack');
  let isDown = false;
  let startX;
  let scrollLeft;

  // 鼠标按下事件 - 开始拖动
  sliderTrack.addEventListener('mousedown', (e) => {
    isDown = true;
    sliderTrack.classList.add('active');
    startX = e.pageX - sliderTrack.offsetLeft;
    scrollLeft = sliderTrack.scrollLeft;
    sliderTrack.style.cursor = 'grabbing'; // 拖动时显示抓取光标
  });

  // 鼠标离开
  sliderTrack.addEventListener('mouseleave', () => {
    if (isDown) resetDragState();
  });

  // 鼠标释放停
  sliderTrack.addEventListener('mouseup', () => {
    if (isDown) resetDragState();
  });

  // 鼠标移动 
  sliderTrack.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - sliderTrack.offsetLeft;
    const walk = (x - startX) * 2; // 拖动速度系数
    sliderTrack.scrollLeft = scrollLeft - walk;
  });

  // 重置
  function resetDragState() {
    isDown = false;
    sliderTrack.classList.remove('active');
    sliderTrack.style.cursor = 'grab';
    const currentScroll = sliderTrack.scrollLeft;
    const targetScroll = Math.round(currentScroll / 300) * 300;
    animateScroll(sliderTrack, currentScroll, targetScroll, 500);
  }

  // 平滑滚动动画
  function animateScroll(element, start, end, duration) {
    const startTime = performance.now();

    function step(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = easeOutCubic(progress);

      element.scrollLeft = start + (end - start) * easeProgress;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // 缓动函数 - 平滑结束
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // 导航按钮事件
  document.getElementById('prevBtn').addEventListener('click', () => {
    const itemWidth = document.querySelector('.slider-item').offsetWidth + 30; // 包含外边距
    sliderTrack.scrollBy({ left: -itemWidth * 2, behavior: 'smooth' });
  });

  document.getElementById('nextBtn').addEventListener('click', () => {
    const itemWidth = document.querySelector('.slider-item').offsetWidth + 30; // 包含外边距
    sliderTrack.scrollBy({ left: itemWidth * 2, behavior: 'smooth' });
  });

  // 触摸
  let touchStartX = 0;

  sliderTrack.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  sliderTrack.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].clientX;
    handleSwipe(touchStartX, touchEndX);
  });

  // 滑动
  function handleSwipe(startX, endX) {
    const minSwipeDistance = 50;
    const swipeDistance = endX - startX;

    if (swipeDistance > minSwipeDistance) {
      // 向右滑动 - 显示前一张
      const itemWidth = document.querySelector('.slider-item').offsetWidth + 30;
      sliderTrack.scrollBy({ left: -itemWidth, behavior: 'smooth' });
    } else if (swipeDistance < -minSwipeDistance) {
      // 向左滑动 - 显示下一张
      const itemWidth = document.querySelector('.slider-item').offsetWidth + 30;
      sliderTrack.scrollBy({ left: itemWidth, behavior: 'smooth' });
    }
  }

  // 初始设置
  sliderTrack.style.cursor = 'grab';
});