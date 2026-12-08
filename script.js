/* =========================================
   히어로 이미지 마우스 패럴랙스
   - 마우스가 히어로 섹션 위에서 움직이면 이미지가 반대 방향으로 살짝 움직여 입체감을 줌
   - 마우스가 나가면 제자리로 부드럽게 돌아옴
   ========================================= */
(function () {
  const hero = document.querySelector('.hero');
  const img = document.querySelector('.hero__img img');
  if (!hero || !img) return;

  // 터치 기기 / '동작 줄이기' 설정이면 효과 끔
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) return;

  const STRENGTH = 25;  // 최대 이동 거리(px) — 키우면 더 많이 움직여요
  const SCALE = 1.06;   // 움직여도 가장자리가 비지 않도록 살짝 확대
  const EASE = 0.08;    // 따라오는 속도(0~1) — 작을수록 더 부드럽고 느려요

  let targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = null;

  function render() {
    curX += (targetX - curX) * EASE;
    curY += (targetY - curY) * EASE;
    img.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${SCALE})`;

    if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  }

  function start() {
    if (!rafId) rafId = requestAnimationFrame(render);
  }

  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    // 섹션 가운데를 0으로, 가장자리를 -1 ~ 1로
    const nx = (e.clientX - r.left) / r.width * 2 - 1;
    const ny = (e.clientY - r.top) / r.height * 2 - 1;
    targetX = -nx * STRENGTH;
    targetY = -ny * STRENGTH;
    start();
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    start();
  });

  // 시작할 때부터 확대 상태로 두어 처음 움직일 때 튀지 않게
  img.style.transform = `translate3d(0, 0, 0) scale(${SCALE})`;
})();
