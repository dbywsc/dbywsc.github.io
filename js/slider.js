(function(){
  function init(){
    const sliderEl = document.getElementById('site-slider');
    if(!sliderEl) return;
    // 防止重复初始化
    if(sliderEl.dataset.sliderInitialized) return;
    sliderEl.dataset.sliderInitialized = '1';

    /* 配置项：根据需要修改 */
    const CONFIG = {
      // 相对于 `src/img/slider/` 的文件名列表（优先使用）
      explicitList: ['1.png', '2.png', '3.png'],
      interval: 4000,       // 自动切换间隔（ms）
      transition: 600,      // 过渡时长（ms），用于 CSS 动画配合
      pauseOnHover: true,
      showControls: true,
      showDots: true
    };

    const images = [];

    function checkImage(url){
      return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(url);
        img.onerror = () => resolve(null);
        img.src = url;
        setTimeout(() => resolve(null), 2000);
      });
    }

    // 先检测显式列表（便于 file:// 环境）
    Promise.all(CONFIG.explicitList.map(name => checkImage('src/img/slider/' + name)))
      .then(results => {
        results.forEach(u => { if(u) images.push(u); });
        if(images.length) return build();
        build();
      });

    function build(){
      sliderEl.innerHTML = '';
      sliderEl.classList.add('has-slider-js');

      // 创建幻灯片元素
      images.forEach((src, idx) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        if(idx === 0) slide.classList.add('active');
        slide.style.backgroundImage = `url("${src}")`;
        // 基本过渡样式（可由 css 覆盖）
        slide.style.transition = `opacity ${CONFIG.transition}ms ease`;
        slide.setAttribute('role','img');
        slide.setAttribute('aria-label', `幻灯片 ${idx+1}`);
        sliderEl.appendChild(slide);
      });

      const slides = Array.from(sliderEl.querySelectorAll('.slide'));
      if(slides.length <= 1) return;

      // Controls
      let active = 0;
      let timer = null;
      let rafId = null;
      let progressEl = null;
      let progressInner = null;
      let timerStartedAt = 0;

      // 进度条 DOM（显示当前自动播放进度）
      progressEl = document.createElement('div');
      progressEl.className = 'slider-progress';
      progressInner = document.createElement('div');
      progressInner.className = 'slider-progress-inner';
      progressEl.appendChild(progressInner);
      sliderEl.appendChild(progressEl);

      function show(index){
        // 先归一化索引，避免传入超出范围的值导致短暂无激活项
        const idx = (index % slides.length + slides.length) % slides.length;
        slides.forEach((s,i)=>{
          s.classList.toggle('active', i === idx);
        });
        active = idx;
        updateDots();
        // 手动切换时重置进度
        resetProgress();
      }

      function next(){ show(active + 1); }
      function prev(){ show(active - 1); }

      function startTimer(){
        stopTimer();
        timer = setInterval(next, CONFIG.interval);
        // 记录开始时间并启动进度动画
        timerStartedAt = Date.now();
        startProgressLoop();
      }
      function stopTimer(){ if(timer) { clearInterval(timer); timer = null; } }

      function startProgressLoop(){
        if(!progressInner) return;
        cancelAnimationFrame(rafId);
        function loop(){
          if(!timerStartedAt) return;
          const elapsed = Date.now() - timerStartedAt;
          const pct = Math.min(1, elapsed / CONFIG.interval) * 100;
          progressInner.style.width = pct + '%';
          if(pct >= 100){
            // will be advanced by interval next(); reset start time
            timerStartedAt = Date.now();
          }
          rafId = requestAnimationFrame(loop);
        }
        rafId = requestAnimationFrame(loop);
      }

      function resetProgress(){
        if(progressInner) progressInner.style.width = '0%';
        timerStartedAt = Date.now();
      }

      // Dots
      let dots = null;
      function updateDots(){
        if(!dots) return;
        Array.from(dots.children).forEach((dot, i)=>{
          dot.classList.toggle('active', i === active);
        });
      }

      if(CONFIG.showControls){
        const prevBtn = document.createElement('button');
        prevBtn.className = 'slider-control prev';
        prevBtn.type = 'button';
        prevBtn.setAttribute('aria-label','上一张');
        prevBtn.innerHTML = '&#10094;';
        prevBtn.addEventListener('click', ()=>{ prev(); resetProgress(); startTimer(); });

        const nextBtn = document.createElement('button');
        nextBtn.className = 'slider-control next';
        nextBtn.type = 'button';
        nextBtn.setAttribute('aria-label','下一张');
        nextBtn.innerHTML = '&#10095;';
        nextBtn.addEventListener('click', ()=>{ next(); resetProgress(); startTimer(); });

        sliderEl.appendChild(prevBtn);
        sliderEl.appendChild(nextBtn);
      }

      if(CONFIG.showDots){
        dots = document.createElement('div');
        dots.className = 'slider-dots';
        images.forEach((_, i)=>{
          const dot = document.createElement('button');
          dot.className = 'dot' + (i===0? ' active':'');
          dot.type = 'button';
          dot.setAttribute('aria-label', `切换到第 ${i+1} 张`);
          dot.addEventListener('click', ()=>{ show(i); startTimer(); });
          dots.appendChild(dot);
        });
        sliderEl.appendChild(dots);
      }

      // 鼠标悬停暂停/恢复
      let onMouseEnter = null;
      let onMouseLeave = null;
      if(CONFIG.pauseOnHover){
        onMouseEnter = function(){
          stopTimer();
          cancelAnimationFrame(rafId);
        };
        onMouseLeave = function(){
          timerStartedAt = Date.now();
          startTimer();
        };
        sliderEl.addEventListener('mouseenter', onMouseEnter);
        sliderEl.addEventListener('mouseleave', onMouseLeave);
      }

      function keyHandler(e){
        if(e.key === 'ArrowLeft') { prev(); startTimer(); }
        if(e.key === 'ArrowRight') { next(); startTimer(); }
      }
      document.addEventListener('keydown', keyHandler);

      // 启动
      show(0);
      startTimer();

      // 清理函数（在需要时可以调用）
      function destroy(){
        stopTimer();
        cancelAnimationFrame(rafId);
        if(CONFIG.pauseOnHover){
          if(onMouseEnter) sliderEl.removeEventListener('mouseenter', onMouseEnter);
          if(onMouseLeave) sliderEl.removeEventListener('mouseleave', onMouseLeave);
        }
        document.removeEventListener('keydown', keyHandler);
        sliderEl.dataset.sliderInitialized = '';
      }

      // 在页面卸载时清理
      window.addEventListener('pagehide', destroy);
      window.addEventListener('beforeunload', destroy);
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();