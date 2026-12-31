
(function(){
  "use strict";

  var $ = function(s, ctx){ return (ctx||document).querySelector(s); };
  var $$ = function(s, ctx){ return Array.prototype.slice.call((ctx||document).querySelectorAll(s)); };

  /* 移动端导航折叠 */
  var navToggle = $('#navToggle');
  var navList = $('#navList');
  navToggle.addEventListener('click', function(){
    var open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#navList a').forEach(function(a){
    a.addEventListener('click', function(){
      if(window.innerWidth < 1024){
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
      }
    });
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth >= 1024){
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* Toast */
  var toast = $('#toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 点赞 */
  var likeBtn = $('#likeBtn');
  var likeCount = $('#likeCount');
  var baseLikes = 128;
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    likeBtn.classList.toggle('active', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    likeCount.textContent = liked ? baseLikes + 1 : baseLikes;
    showToast(liked ? '已点赞，感谢你的认可' : '已取消点赞');
  });

  /* 收藏 */
  var favBtn = $('#favBtn');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.classList.toggle('active', faved);
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    favBtn.textContent = faved ? '已收藏' : '收藏';
    showToast(faved ? '已加入收藏' : '已取消收藏');
  });

  /* 复制链接 */
  $('#copyBtn').addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }, function(){
        fallbackCopy(url);
      });
    }else{
      fallbackCopy(url);
    }
  });
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try{
      document.execCommand('copy');
      showToast('链接已复制到剪贴板');
    }catch(e){
      showToast('复制失败，请手动复制地址栏链接');
    }
    document.body.removeChild(ta);
  }

  /* 弹窗 */
  var modalMask = $('#modalMask');
  var modalTitle = $('#modalTitle');
  var modalText = $('#modalText');
  var lastFocus = null;
  function openModal(title, text){
    lastFocus = document.activeElement;
    modalTitle.textContent = title;
    modalText.textContent = text;
    modalMask.classList.add('show');
    $('#modalClose').focus();
  }
  function closeModal(){
    modalMask.classList.remove('show');
    if(lastFocus && lastFocus.focus){ lastFocus.focus(); }
  }
  $('#modalClose').addEventListener('click', closeModal);
  modalMask.addEventListener('click', function(e){
    if(e.target === modalMask){ closeModal(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modalMask.classList.contains('show')){ closeModal(); }
  });

  $('#authorBtn').addEventListener('click', function(){
    openModal('作者与内容说明',
      '本文由亲密关系内容编辑组整理，依据公开的健康常识与沟通经验撰写，聚焦“女生捏男生睾丸代表什么”这一话题的举动解读与边界提醒。内容不构成医学诊断，如有疼痛或持续不适，请咨询专业医生。');
  });

  /* 分享提示 */
  $('#shareBtn').addEventListener('click', function(){
    openModal('分享提示',
      '可将本页链接分享给正在困惑的朋友，建议在私密、安静的环境下阅读与讨论。涉及个人隐私的内容，请勿在公开场合传播。');
  });

  /* 反馈弹窗 */
  $('#reportBtn').addEventListener('click', function(){
    openModal('问题反馈',
      '如果发现内容表述不准确、存在误导，或希望补充某类相处场景的解析，欢迎通过页面底部信息反馈。我们会持续修订这类亲密关系话题的说明。');
  });

  /* 搜索 + 标签筛选 */
  var qaItems = $$('.qa');
  var chips = $$('.chip');
  var searchInput = $('#searchInput');
  var emptyState = $('#emptyState');
  var resultHint = $('#resultHint');
  var activeFilter = 'all';

  function filterQa(){
    var kw = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    qaItems.forEach(function(item){
      var tag = item.getAttribute('data-tag') || '';
      var text = (item.textContent || '').toLowerCase();
      var matchTag = (activeFilter === 'all') || (tag.indexOf(activeFilter) !== -1);
      var matchKw = (!kw) || text.indexOf(kw) !== -1;
      var show = matchTag && matchKw;
      item.style.display = show ? '' : 'none';
      if(show){ visible++; }
    });
    emptyState.style.display = visible === 0 ? 'block' : 'none';
    resultHint.textContent = visible === 0 ? '没有匹配结果' : ('当前显示 ' + visible + ' 条解析');
  }

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      activeFilter = chip.getAttribute('data-filter');
      filterQa();
    });
  });
  searchInput.addEventListener('input', filterQa);
  searchInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); filterQa(); }
  });
  filterQa();

  /* 回到顶部 */
  var toTop = $('#toTop');
  var ticking = false;
  function updateTop(){
    if(window.pageYOffset > 380){ toTop.classList.add('show'); }
    else{ toTop.classList.remove('show'); }
    ticking = false;
  }
  window.addEventListener('scroll', function(){
    if(!ticking){
      window.requestAnimationFrame(updateTop);
      ticking = true;
    }
  });
  toTop.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
