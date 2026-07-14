/**
 * 前置摄像头管理器
 * 使用 getUserMedia API 调用手机前置摄像头
 * 支持多视频元素共享同一路流
 */
const CameraManager = {
  stream: null,
  videoElements: [],
  active: false,
  error: null,

  /**
   * 启动前置摄像头
   * @param {HTMLVideoElement[]} videoEls - 需要绑定摄像头画面的 video 元素数组
   */
  async start(videoEls) {
    if (!Array.isArray(videoEls)) {
      videoEls = [videoEls];
    }
    this.videoElements = videoEls.filter(Boolean);

    // 如果已有流，直接绑定
    if (this.stream) {
      this._bindToVideos();
      return true;
    }

    // 检查 API 支持
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.error = 'unsupported';
      this._showPlaceholders('浏览器不支持摄像头');
      return false;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 720 },
          height: { ideal: 1280 }
        },
        audio: false
      });
      this.active = true;
      this.error = null;
      this._bindToVideos();
      return true;
    } catch (err) {
      console.warn('[CameraManager] 摄像头启动失败:', err);
      this.error = err.name || 'unknown';
      let msg = '摄像头不可用';
      if (err.name === 'NotAllowedError') {
        msg = '请允许摄像头权限';
      } else if (err.name === 'NotFoundError') {
        msg = '未检测到摄像头';
      } else if (err.name === 'NotReadableError') {
        msg = '摄像头被占用';
      }
      this._showPlaceholders(msg);
      return false;
    }
  },

  /**
   * 将流绑定到所有 video 元素
   */
  _bindToVideos() {
    this.videoElements.forEach(videoEl => {
      if (!videoEl) return;
      try {
        videoEl.srcObject = this.stream;
        videoEl.autoplay = true;
        videoEl.playsInline = true;
        videoEl.muted = true;
        // 隐藏占位符
        const placeholder = videoEl.parentElement?.querySelector('.camera-placeholder');
        if (placeholder) placeholder.style.display = 'none';
        videoEl.style.display = '';
        videoEl.play().catch(() => {});
      } catch (e) {
        console.warn('[CameraManager] 绑定 video 失败:', e);
      }
    });
  },

  /**
   * 显示占位画面
   */
  _showPlaceholders(msg) {
    this.videoElements.forEach(videoEl => {
      if (!videoEl) return;
      videoEl.style.display = 'none';
      const parent = videoEl.parentElement;
      if (!parent) return;
      let placeholder = parent.querySelector('.camera-placeholder');
      if (!placeholder) {
        placeholder = document.createElement('div');
        placeholder.className = 'camera-placeholder';
        parent.appendChild(placeholder);
      }
      placeholder.style.display = '';
      placeholder.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        <span>${msg}</span>
      `;
    });
  },

  /**
   * 停止摄像头并释放资源
   */
  stop() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    this.videoElements.forEach(videoEl => {
      if (videoEl) {
        try { videoEl.srcObject = null; } catch (e) {}
      }
    });
    this.videoElements = [];
    this.active = false;
  },

  /**
   * 为容器生成摄像头 HTML
   * @param {string} className - 额外的 CSS 类名
   * @returns {string} video 元素 HTML
   */
  getVideoHTML(className = '') {
    return `<video class="camera-video ${className}" autoplay playsinline muted style="display:none"></video>`;
  }
};
