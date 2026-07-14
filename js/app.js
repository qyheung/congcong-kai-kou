/**
 * 聪聪开口 - SPA 路由与全局状态管理
 */
const App = {
  routes: {},
  currentRoute: null,
  currentPage: null,
  state: {
    phoneme: '啊',
    pinyin: 'ā',
    phonemeType: '单元音',
    phonemeDesc: '嘴巴自然张开',
    streak: 4,
    babyName: '暖暖',
  },

  /**
   * 注册页面
   */
  register(route, pageModule) {
    this.routes[route] = pageModule;
  },

  /**
   * 导航到指定路由
   */
  navigate(route, params = {}) {
    Object.assign(this.state, params);
    if (location.hash !== '#' + route) {
      location.hash = route;
    } else {
      this._renderRoute(route);
    }
  },

  /**
   * 返回上一页
   */
  back() {
    history.back();
  },

  /**
   * 初始化应用
   */
  init() {
    window.addEventListener('hashchange', () => {
      this._handleHashChange();
    });
    this._handleHashChange();
  },

  _handleHashChange() {
    const hash = location.hash.replace('#', '') || 'home';
    this._renderRoute(hash);
  },

  _renderRoute(route) {
    const page = this.routes[route];
    if (!page) {
      this._renderRoute('home');
      return;
    }

    if (this.currentPage && this.currentPage.unmount) {
      try { this.currentPage.unmount(); } catch (e) { console.warn(e); }
    }
    CameraManager.stop();

    const app = document.getElementById('app');
    app.innerHTML = page.render();

    app.scrollTop = 0;
    window.scrollTo(0, 0);

    this.currentRoute = route;
    this.currentPage = page;

    if (window.lucide) lucide.createIcons();

    if (page.mount) {
      requestAnimationFrame(() => {
        try { page.mount(); } catch (e) { console.warn(e); }
      });
    }

    this._renderTabBar(route);
  },

  _renderTabBar(route) {
    const tabBarRoutes = ['home', 'library', 'content', 'profile'];
    const existing = document.getElementById('app-tab-bar');
    if (existing) existing.remove();

    if (!tabBarRoutes.includes(route)) return;

    const items = [
      { route: 'home', icon: 'home', label: '每日康复' },
      { route: 'library', icon: 'book-open', label: '发音资源' },
      { route: 'content', icon: 'pen-line', label: '训练内容' },
      { route: 'profile', icon: 'user', label: '我的' },
    ];

    const el = document.createElement('div');
    el.id = 'app-tab-bar';
    el.className = 'bottom-nav';
    el.innerHTML = `
      <div class="bottom-nav-inner">
        ${items.map(item => `
          <button class="nav-item ${route === item.route ? 'active' : ''}" onclick="App.navigate('${item.route}')">
            <i data-lucide="${item.icon}"></i>
            <span>${item.label}</span>
          </button>
        `).join('')}
      </div>
    `;
    document.getElementById('phone-frame').appendChild(el);
    if (window.lucide) lucide.createIcons({ root: el });
  },

  /**
   * 生成底部导航栏 HTML
   */
  getBottomNav(active) {
    const items = [
      { route: 'home', icon: 'home', label: '每日康复' },
      { route: 'library', icon: 'book-open', label: '发音资源' },
      { route: 'content', icon: 'pen-line', label: '训练内容' },
      { route: 'profile', icon: 'user', label: '我的' },
    ];
    return `
      <div class="bottom-nav">
        <div class="bottom-nav-inner">
          ${items.map(item => `
            <button class="nav-item ${active === item.route ? 'active' : ''}" onclick="App.navigate('${item.route}')">
              <i data-lucide="${item.icon}"></i>
              <span>${item.label}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  /**
   * 生成状态栏 HTML
   */
  getStatusBar(light = false) {
    return `
      <div class="${light ? 'status-bar-light' : 'status-bar'}">
        <span>9:41</span>
        <div style="display:flex;align-items:center;gap:6px">
          <i data-lucide="signal" style="width:16px;height:16px"></i>
          <i data-lucide="wifi" style="width:16px;height:16px"></i>
          <i data-lucide="battery-medium" style="width:22px;height:16px"></i>
        </div>
      </div>
    `;
  },

  togglePipFullscreen() {
    const fullscreen = document.getElementById('pip-fullscreen');
    if (!fullscreen) return;
    if (fullscreen.style.display === 'none' || fullscreen.style.display === '') {
      fullscreen.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    } else {
      fullscreen.style.display = 'none';
      document.body.style.overflow = '';
    }
  },

  togglePipMute(event) {
    if (event) event.stopPropagation();
    const pipVideo = document.getElementById('pip-video');
    const pipVideoFull = document.getElementById('pip-video-full');
    const pipMuteIcon = document.getElementById('pip-mute-icon');
    const pipFullscreenMuteIcon = document.getElementById('pip-fullscreen-mute-icon');

    if (!pipVideo) return;

    const newMuted = !pipVideo.muted;
    pipVideo.muted = newMuted;
    if (pipVideoFull) pipVideoFull.muted = newMuted;

    // 更新图标：静音是 volume-x，取消静音是 volume-2
    if (pipMuteIcon) {
      pipMuteIcon.setAttribute('data-lucide', newMuted ? 'volume-x' : 'volume-2');
      if (window.lucide) {
        lucide.createIcons({ root: pipMuteIcon.parentElement });
      }
    }
    if (pipFullscreenMuteIcon) {
      pipFullscreenMuteIcon.setAttribute('data-lucide', newMuted ? 'volume-x' : 'volume-2');
      if (window.lucide) {
        lucide.createIcons({ root: pipFullscreenMuteIcon.parentElement });
      }
    }
  },

  retryFollow() {
    this._renderRoute('follow');
  },

  retryMic() {
    // 重新初始化当前页面的麦克风
    const page = this.currentPage;
    if (page && typeof page.initAudio === 'function') {
      page.initAudio();
    } else {
      // 兜底：重新渲染整个页面
      this._renderRoute('follow');
    }
  },

  toast(msg) {
    const existing = document.getElementById('app-toast');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = 'app-toast';
    el.textContent = msg;
    Object.assign(el.style, {
      position: 'fixed', bottom: '120px', left: '50%', transform: 'translateX(-50%)',
      background: 'rgba(0,0,0,0.75)', color: '#fff', padding: '10px 24px',
      borderRadius: '20px', fontSize: '14px', fontWeight: '600', zIndex: '9999',
      whiteSpace: 'nowrap', pointerEvents: 'none',
      animation: 'toast-in 0.25s ease',
    });
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'toast-out 0.25s ease forwards';
      el.addEventListener('animationend', () => el.remove());
    }, 1800);
  },

  generateDefaultDemoVideo() {
    if (App.state.recordedVideo) {
      URL.revokeObjectURL(App.state.recordedVideo);
    }

    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    const stream = canvas.captureStream(30);
    const mediaRecorder = new MediaRecorder(stream);
    const chunks = [];

    return new Promise((resolve) => {
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        App.state.recordedVideo = url;
        resolve(url);
      };

      mediaRecorder.start();

      let frame = 0;
      const totalFrames = 90;
      const phoneme = App.state.phoneme || '啊';

      const animate = () => {
        ctx.fillStyle = '#D96A4A';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        ctx.fillStyle = '#F1E6DD';
        ctx.beginPath();
        ctx.arc(centerX, centerY - 30, 80, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(centerX - 25, centerY - 50, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX + 25, centerY - 50, 8, 0, Math.PI * 2);
        ctx.fill();

        const progress = frame / totalFrames;
        let mouthOpen = 0;

        if (progress < 0.1) {
          mouthOpen = progress * 10;
        } else if (progress < 0.7) {
          mouthOpen = 1;
        } else {
          mouthOpen = 1 - (progress - 0.7) * 2.5;
        }

        let mouthWidth, mouthHeight, innerOffset;
        if (phoneme === '啊') {
          mouthWidth = 60;
          mouthHeight = 15 + mouthOpen * 55;
          innerOffset = 5;
        } else if (phoneme === '哦') {
          mouthWidth = 35 + mouthOpen * 25;
          mouthHeight = 12 + mouthOpen * 40;
          innerOffset = 4;
        } else {
          mouthWidth = 45 + mouthOpen * 25;
          mouthHeight = 8 + mouthOpen * 20;
          innerOffset = 3;
        }

        ctx.fillStyle = '#E8C4B8';
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 20, mouthWidth, mouthHeight, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#B35A45';
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 20 + innerOffset, mouthWidth * 0.8, mouthHeight * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#8B4545';
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 20 + innerOffset * 2, mouthWidth * 0.6, mouthHeight * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        frame++;
        if (frame < totalFrames) {
          requestAnimationFrame(animate);
        } else {
          mediaRecorder.stop();
        }
      };

      animate();
    });
  },
};
