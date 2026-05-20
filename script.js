// 场景详情页 - 根据 ?n=1..5 加载对应场景与文字
// 集成 Pannellum 全景查看器
(function () {
  var jdData = {
    1: { bt: '初入净土', wz: '我从一朵莲花中醒来，身子还浸在水里。池水是温的，泛着七宝的光，我的手指轻轻划过水面，带起一圈细碎的涟漪。远处对岸的楼台都罩在一层薄雾里，看不太清，只有几株宝树透出幽幽的光。我不敢动，怕这梦一般的景象会散——就这样躺着吧，让水波托着我，像母亲的手。', img: 'img/节点1.png', qj: 'img/全景图/全景图节点1.jpg' },
    2: { bt: '遥望彼岸', wz: '上了岸，站在平台边上。往北望去，一级一级的台阶通往高处，尽头是一座大殿，大得让我心里发颤。那殿的台基就比我还高，殿身隐在光影里，只觉庄严得不敢直视。可我脚下不由自主地往前迈了一步——那里似乎有一种声音在唤我，不是用耳朵听的，是心里听见的。', img: 'img/节点2.png', qj: 'img/全景图/全景图节点2.png' },
    3: { bt: '循声而去', wz: '抬头看天，空中悬着琵琶、箜篌，没有人在弹，却有音乐飘下来。一道光穿过那些乐器，散成金黄的尘雾，把整个天空都染暖了。我的眼眶忽然热了——这乐声不是外来的，是从我心底长出来的。我站在那里，忘了走路，只想让这光多照我一会儿。', img: 'img/节点3.png', qj: 'img/全景图/全景图节点3.png' },
    4: { bt: '穿过回廊', wz: '走进回廊，两边的柱子一排排往后退。阳光从柱子间漏进来，在地上画出一道道明暗相间的条纹。我走得很慢，每一步都踩在光带上。廊道里很安静，只有自己的脚步声和远处隐隐的天乐。那些柱子像在为我让路，又像在为我送行——心里忽然平静下来，像一池被风吹皱的水重新归于澄澈。', img: 'img/节点4.png', qj: 'img/全景图/全景图节点4.png' },
    5: { bt: '仰望佛光', wz: '终于站在大殿前，前面是无数人的背影。殿门开着，金色的光从里面涌出来，落在那些背影的肩上，也落在我的身上。我没有再往前走——就在这里停住。光暖暖的，像一件衣裳披着我。我闭上眼睛，心里只有一个念头：到了。不再漂泊，不再恐惧。这里就是归宿。', img: 'img/节点5.png', qj: 'img/全景图/全景图节点5.png' }
  };
  function getQ(name) { var s = window.location.search.substring(1); var arr = s.split('&'); for (var i = 0; i < arr.length; i++) { var kv = arr[i].split('='); if (decodeURIComponent(kv[0]) === name) return decodeURIComponent(kv[1] || ''); } return ''; }
  var n = parseInt(getQ('n'),10); if (!jdData[n]) n=1; var d=jdData[n];
  var bgEl = document.getElementById('jd1-bg'); var btEl = document.getElementById('jd1-bt'); var wzEl = document.getElementById('jd1-wz'); var prevEl = document.getElementById('jd1-prev'); var nextEl = document.getElementById('jd1-next'); var qjBtn = document.getElementById('jd1-qjbtn'); var seqEl = document.getElementById('jd1-seq');
  if (bgEl) bgEl.style.backgroundImage = "url('"+d.img+"')"; if (btEl) btEl.textContent = d.bt; if (wzEl) wzEl.textContent = d.wz; if (seqEl) seqEl.textContent = '场景 '+n+' / 5';
  var prev = n-1; var next = n+1;
  if (prevEl) { if (prev>=1) prevEl.href='jd.html?n='+prev; else prevEl.style.visibility='hidden'; }
  if (nextEl) { if (next<=5) nextEl.href='jd.html?n='+next; else nextEl.style.visibility='hidden'; }
  // 全景查看器
  var overlay = document.getElementById('panoramaOverlay'); var viewerContainer = document.getElementById('panoramaViewer'); var closeBtn = document.getElementById('closePanoramaBtn'); var currentViewer = null;
  function closePanorama() { if (currentViewer) { currentViewer.destroy(); currentViewer=null; } if(overlay) overlay.style.display='none'; document.body.style.overflow=''; }
  function openPanorama(url) { if(!overlay||!viewerContainer) return; overlay.style.display='flex'; document.body.style.overflow='hidden'; if(currentViewer){ currentViewer.destroy(); currentViewer=null; } viewerContainer.innerHTML=''; currentViewer = pannellum.viewer(viewerContainer,{ type:'equirectangular', panorama:url, autoLoad:true, autoRotate:-2, showZoomCtrl:true, showFullscreenCtrl:true, mouseZoom:true, compass:true, hfov:100 }); }
  if(qjBtn) qjBtn.addEventListener('click',function(e){ e.preventDefault(); if(d.qj) openPanorama(d.qj); else console.error('未设置全景图路径'); });
  if(closeBtn) closeBtn.addEventListener('click',closePanorama);
  if(overlay) overlay.addEventListener('click',function(e){ if(e.target===overlay) closePanorama(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && overlay && overlay.style.display==='flex') closePanorama(); });
  document.title = d.bt+' - 圣域彼岸';
})();