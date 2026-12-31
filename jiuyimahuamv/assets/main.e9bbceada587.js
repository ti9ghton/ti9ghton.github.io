
(function(){
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mainNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* ---------- 搜索 + 标签筛选 ---------- */
  var searchInput = document.getElementById('searchInput');
  var resetBtn = document.getElementById('resetBtn');
  var filterNote = document.getElementById('filterNote');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#workGrid .card'));
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-bar .filter-btn'));
  var activeTag = 'all';

  function applyFilter(){
    var kw = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var tags = card.getAttribute('data-tags') || '';
      var text = card.textContent.toLowerCase();
      var tagOk = (activeTag === 'all') || tags.indexOf(activeTag) !== -1;
      var kwOk = kw === '' || text.indexOf(kw) !== -1;
      var show = tagOk && kwOk;
      card.classList.toggle('is-hidden', !show);
      if(show) visible++;
    });
    filterNote.textContent = visible === 0
      ? '没有匹配的栏目，请尝试其他关键词或重置筛选。'
      : '当前显示 ' + visible + ' 个栏目。';
  }

  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      activeTag = btn.getAttribute('data-tag');
      filterBtns.forEach(function(b){
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  searchInput.addEventListener('input', applyFilter);
  resetBtn.addEventListener('click', function(){
    searchInput.value = '';
    activeTag = 'all';
    filterBtns.forEach(function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-tag') === 'all' ? 'true' : 'false');
    });
    applyFilter();
  });

  /* ---------- FAQ 展开折叠 ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('#faqList .faq-item'));
  faqItems.forEach(function(item){
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function(){
      var isOpen = item.classList.toggle('open');
      q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- 点赞 ---------- */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    var n = parseInt(likeCount.textContent, 10);
    likeCount.textContent = liked ? n + 1 : n - 1;
    likeBtn.classList.toggle('liked', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    showToast(liked ? '感谢点赞，已记录你的支持' : '已取消点赞');
  });

  /* ---------- 收藏 ---------- */
  var saveBtn = document.getElementById('saveBtn');
  var saveText = document.getElementById('saveText');
  var saved = false;
  saveBtn.addEventListener('click', function(){
    saved = !saved;
    saveBtn.classList.toggle('saved', saved);
    saveBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    saveText.textContent = saved ? '已收藏' : '收藏';
    showToast(saved ? '已加入收藏，下次可回来看' : '已取消收藏');
  });

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){
      toastEl.classList.remove('show');
    }, 2200);
  }

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    function fallback(){
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly','');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try{ document.execCommand('copy'); }catch(err){}
      document.body.removeChild(ta);
      showToast('链接已复制到剪贴板');
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }).catch(fallback);
    }else{
      fallback();
    }
  });

  /* ---------- 分享提示 ---------- */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    showToast('已生成分享提示：可复制链接或转发给朋友');
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  function toggleToTop(){
    if(window.scrollY > 420){
      toTop.classList.add('show');
    }else{
      toTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', toggleToTop, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
  toggleToTop();
})();
