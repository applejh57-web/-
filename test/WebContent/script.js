window.onload = function () {
  var frames = document.getElementsByClassName('frame');
  var navBtns = document.getElementsByClassName('nav-btn');
  var openReelsBtn = document.getElementById('openReels');
  var reelsOverlay = document.getElementById('reelsOverlay');
  var overlayContent = document.getElementById('overlayContent');
  var reelsBack = document.getElementById('reelsBack');
  var profileGrid = document.getElementById('profileGrid');
  var feedList = document.getElementById('feedList');

  // 프레임 전환
  function showFrame(id) {
    for (var i = 0; i < frames.length; i++) {
      frames[i].className = 'frame';
    }
    document.getElementById(id).className = 'frame active';
    for (var j = 0; j < navBtns.length; j++) {
      navBtns[j].classList.remove('active');
      if (navBtns[j].getAttribute('data-target') === id) {
        navBtns[j].classList.add('active');
      }
    }
  }

  // 네비게이션
  for (var k = 0; k < navBtns.length; k++) {
    navBtns[k].onclick = function () {
      var target = this.getAttribute('data-target');
      if (target === 'reels') {
        openReels();
      } else {
        closeReels();
        showFrame(target);
      }
    };
  }

  // 프로필 그리드
  for (var n = 1; n <= 9; n++) {
    var img = document.createElement('img');
    img.src = 'https://picsum.photos/seed/p' + n + '/400/400';
    img.alt = '사진 ' + n;
    profileGrid.appendChild(img);
  }

  // 피드 생성
  for (var m = 1; m <= 3; m++) {
    var post = document.createElement('div');
    post.className = 'card';
    post.innerHTML =
      '<p><strong>user_' + m + '</strong></p>' +
      '<img src="https://picsum.photos/seed/post' + m + '/400/300" alt="피드 이미지" style="width:100%;border-radius:8px;" />';
    feedList.appendChild(post);
  }

  // 릴스 열기
  var ytId = 'K0dKczba2Ds';
  function openReels() {
    overlayContent.innerHTML = '';
    var iframe = document.createElement('iframe');
    iframe.setAttribute('src', 'https://www.youtube.com/embed/' + ytId + '?autoplay=1&mute=1');
    iframe.setAttribute('title', 'YouTube Reels');
    iframe.setAttribute('allow', 'autoplay; encrypted-media');
    overlayContent.appendChild(iframe);
    reelsOverlay.style.display = 'flex';
    document.getElementById('bottomNav').style.display = 'none';
  }

  function closeReels() {
    reelsOverlay.style.display = 'none';
    overlayContent.innerHTML = '';
    document.getElementById('bottomNav').style.display = 'flex';
  }

  openReelsBtn.onclick = openReels;
  reelsBack.onclick = function () {
    closeReels();
    showFrame('feed');
  };
};
