(function(){
  const reviews = [
    {
      title: '第一节三晋多校ACM队招新联赛回顾',
      content: `<p>讲题与滚榜。</p>`,
      // 请把下面的 bvid 替换为真实视频的 BV 或 av 链接参数
      embed: `<div class="embed-responsive">
    <iframe src="//player.bilibili.com/player.html?isOutside=true&aid=115518111484688&bvid=BV1KFkSBREy2&cid=33849214405&p=1"
      allowfullscreen="true" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>`
    }
  ];

  function $(s, root=document) { return root.querySelector(s); }
  function $all(s, root=document) { return Array.from(root.querySelectorAll(s)); }

  const modal = $('#cases-modal');
  const overlay = modal && $('.cases-modal-overlay', modal);
  const bodyEl = modal && $('#cases-modal-body');
  const titleEl = modal && $('#cases-modal-title');

  function openModal(index){
    const item = reviews[index];
    if(!item) return;
    titleEl.textContent = item.title || '';
    // 清除旧内容，优先插入文字内容，再插入 embed（iframe）
    bodyEl.innerHTML = (item.content || '') + (item.embed ? `<div style="margin-top:12px;">${item.embed}</div>` : '');
    modal.setAttribute('aria-hidden','false');
    // 禁止背景滚动
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    // 将焦点放到 modal 以便键盘可操作
    const closeBtn = modal.querySelector('[data-close]') || modal;
    if(closeBtn && closeBtn.focus) closeBtn.focus();
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    // 移除嵌入 iframe，释放资源（避免继续播放）
    if(bodyEl){
      // 删除所有 iframe 或清空内容
      Array.from(bodyEl.querySelectorAll('iframe')).forEach(f => f.remove());
      bodyEl.innerHTML = '';
    }
  }

  // 绑定按钮（使用 data-index 与 review 页面卡片一致）
  document.addEventListener('click', function(e){
    const btn = e.target.closest('[data-index]');
    if(btn && btn.dataset.index != null){
      openModal(Number(btn.dataset.index));
      return;
    }
    if(e.target.closest('[data-close]')) { closeModal(); return; }
  });

  if(overlay) overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // 便于调试
  window.__review_open = openModal;
})();