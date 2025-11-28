// 简单实例：案例数据与模态控制
(function(){
  const cases = [
    {
      title: '第一届三晋多校ACM队招新联赛',
      content: `<h4>2025年11月8日，由中北大学、山西大学、太原理工大学、太原科技大学、山西工程科技职业大学、山西工商学院各校ACM队联合承办的第一届
      三晋多校ACM队招新联赛成功举行。其中山西大学坞城校区、山西大学东山校区与大同校区、太原理工大学、中北大学、太原科技大学、山西工程科技职业大学共六个赛站共四百多人
      参加线下赛，各赛点各产生一块金牌、两块银牌、三块铜牌，共36人获奖，并产生一个总冠军。同时线上共1903人报名同步赛。</p>
      <p>本次联赛旨在通过多校联合举办的形式，促进山西省内高校间的交流与合作，提升各校ACM队的整体实力和影响力。各校ACM队通过此次联赛，不仅展示了各自的编程能力和团队协作精神，也为广大计算机爱好者提供了一个切磋技艺、交流经验的平台。</p>
      <p>比赛平台使用牛客竞赛平台与SXUOJ，由三晋多校技术组负责命题与准备工作<p>
      <img src="src/img/cases/1.png" style="max-width:100%;margin:12px 0;"></p>
      <img src="src/img/cases/2.png" style="max-width:100%;margin:12px 0;"></p>
      <img src="src/img/cases/3.png" style="max-width:100%;margin:12px 0;"></p>
      <img src="src/img/cases/4.png" style="max-width:100%;margin:12px 0;"></p>
      `
    }
  ];

  function $(s, root=document) { return root.querySelector(s); }
  function $all(s, root=document) { return Array.from(root.querySelectorAll(s)); }

  const modal = $('#cases-modal');
  const overlay = modal && $('.cases-modal-overlay', modal);
  const bodyEl = modal && $('#cases-modal-body');
  const titleEl = modal && $('#cases-modal-title');

  function openModal(index){
    const item = cases[index];
    if(!item) return;
    titleEl.textContent = item.title;
    bodyEl.innerHTML = item.content;
    modal.setAttribute('aria-hidden','false');
    // 禁止背景滚动
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    bodyEl.innerHTML = '';
  }

  // 绑定按钮
  document.addEventListener('click', function(e){
    const btn = e.target.closest('[data-index]');
    if(btn && btn.dataset.index != null){
      openModal(Number(btn.dataset.index));
      return;
    }
    if(e.target.closest('[data-close]')) { closeModal(); return; }
  });

  // overlay 点击关闭
  if(overlay) overlay.addEventListener('click', closeModal);

  // ESC 关闭
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // 导出到 window（便于调试）
  window.__cases_open = openModal;
})();