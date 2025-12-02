(function(){
  const ppts = [
    { title: '二分查找与二分答案', meta: '基础算法', path: 'src/ppt/AlgorithmPPT/algorithmBase/binarysearch.pdf' },
    { title: '并查集', meta: '数据结构', path: 'src/ppt/AlgorithmPPT/dataStruct/DSU.pdf' }
  ];

  const listRoot = document.getElementById('ppt-list');

  // 渲染列表：改为直接生成链接（新标签打开），不再使用模态预览
  function renderList(){
    if(!listRoot) return;
    listRoot.innerHTML = '';
    ppts.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'ppt-card';
      const href = item.path.match(/^https?:\/\//i) ? item.path : (location.origin + '/' + item.path.replace(/^\/+/, ''));
      card.innerHTML = `
        <div class="ppt-body" style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <div>
            <div class="ppt-title">${escapeHtml(item.title)}</div>
            <div class="ppt-meta">${escapeHtml(item.meta || '')}</div>
          </div>
          <div class="ppt-actions">
            <a class="btn" href="${href}" target="_blank" rel="noopener">打开</a>
          </div>
        </div>
      `;
      listRoot.appendChild(card);
    });
  }

  // 小工具：转义
  function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; }); }

  // 初始化渲染
  renderList();
})();