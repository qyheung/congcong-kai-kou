/**
 * 宝宝跟着说 - 声音反馈模式
 * PiP 小窗播放妈妈录制的视频，背景颜色自动循环变化，水波纹动画，检测到正确发音时变绿
 */
App.register('follow', {
  render() {
    const { phoneme, pinyin } = App.state;
    return `
      <div class="page-fullscreen follow-bg" id="follow-page" style="background:linear-gradient(160deg,#5BA3C2 0%,#3d7a95 55%,#2a5c73 100%);color:rgba(251,246,238,0.95);overflow:hidden">

        <!-- 水波纹扩散动画 -->
        <div class="ripple-wrap">
          <div class="ripple ripple-1"></div>
          <div class="ripple ripple-2"></div>
          <div class="ripple ripple-3"></div>
          <div class="ripple ripple-4"></div>
          <div class="ripple ripple-5"></div>
          <div class="ripple ripple-6"></div>
        </div>

        <!-- 闪光点 -->
        <div class="sparkle-dot animate-twinkle" style="top:20%;left:8%;animation-delay:0s"></div>
        <div class="sparkle-dot animate-twinkle" style="top:35%;left:6%;animation-delay:1.2s;width:6px;height:6px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:55%;right:5%;animation-delay:1.8s;width:10px;height:10px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:75%;left:10%;animation-delay:0.4s;width:6px;height:6px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:90%;right:14%;animation-delay:2.2s;width:9px;height:9px"></div>

        <!-- 顶部栏 + PiP 摄像头小窗 -->
        <div class="pip-wrap" style="position:relative;z-index:10">
          <button class="circle-btn" onclick="App.back()">
            <i data-lucide="chevron-left" style="width:20px;height:20px;color:#2a5c73;stroke-width:2.5"></i>
          </button>

          <!-- PiP: 妈妈录制的示范视频 -->
          <div class="pip animate-pip" id="pip-container" style="cursor:pointer">
            <video class="camera-video" id="pip-video" autoplay playsinline muted loop style="object-position:center 30%" onclick="App.togglePipFullscreen()"></video>
            <div class="camera-placeholder" style="display:none">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              <span>加载中...</span>
            </div>
            <div class="pip-bracket pip-tl"></div>
            <div class="pip-bracket pip-tr"></div>
            <div class="pip-bracket pip-bl"></div>
            <div class="pip-bracket pip-br"></div>
            <div class="pip-badge">
              <span class="dot animate-pulse-dot"></span>
              <span>妈妈</span>
            </div>
            <div class="pip-mute-btn" id="pip-mute-btn" onclick="App.togglePipMute(event)">
              <i data-lucide="volume-x" id="pip-mute-icon" style="width:14px;height:14px"></i>
            </div>
            <div class="pip-expand-hint" onclick="App.togglePipFullscreen()">
              <i data-lucide="maximize" style="width:14px;height:14px"></i>
            </div>
          </div>
        </div>

        <!-- PiP 全屏层 -->
        <div class="pip-fullscreen" id="pip-fullscreen" style="display:none">
          <video class="camera-video" id="pip-video-full" autoplay playsinline muted loop style="object-position:center 30%"></video>
          <div class="pip-fullscreen-close" onclick="App.togglePipFullscreen()">
            <i data-lucide="x" style="width:24px;height:24px"></i>
          </div>
          <div class="pip-fullscreen-badge">
            <span class="dot animate-pulse-dot"></span>
            <span>妈妈示范</span>
          </div>
          <div class="pip-fullscreen-mute" id="pip-fullscreen-mute" onclick="App.togglePipMute(event)">
            <i data-lucide="volume-x" id="pip-fullscreen-mute-icon" style="width:18px;height:18px"></i>
          </div>
        </div>

        <!-- 主区域：宝宝练习 -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 28px 80px;position:relative;z-index:5">

          <div style="font-family:Georgia,'Times New Roman',serif;font-size:28px;font-style:italic;color:rgba(251,246,238,0.75);margin-bottom:4px;line-height:1">${pinyin}</div>
          <div class="kaiti" style="font-size:100px;font-weight:900;color:rgba(251,246,238,0.98);text-shadow:0 4px 20px rgba(0,0,0,0.2);line-height:1.1;margin-bottom:28px">${phoneme}</div>

          <!-- 状态提示：显示准确率 -->
          <div id="follow-status" style="font-size:20px;font-weight:800;color:rgba(251,246,238,0.95);margin-bottom:8px">准确率 0%</div>

          <!-- 反馈提示 -->
          <div id="feedback-badge" style="padding:8px 20px;border-radius:999px;background:rgba(251,246,238,0.15);border:1px solid rgba(251,246,238,0.2);font-size:13px;font-weight:600;color:rgba(251,246,238,0.85);display:none">
            说得很棒！继续加油 🌟
          </div>
        </div>

        <!-- 底部按钮组 -->
        <div style="position:absolute;bottom:calc(30px + env(safe-area-inset-bottom));left:0;right:0;display:flex;justify-content:center;gap:12px;z-index:10">
          <button class="btn-white-outline" onclick="App.navigate('feedback')">
            <i data-lucide="x" style="width:18px;height:18px"></i>
            <span>结束练习</span>
          </button>
          <button class="btn-white-fill" id="retry-btn" onclick="App.retryFollow()">
            <i data-lucide="rotate-ccw" style="width:18px;height:18px"></i>
            <span>再来一次</span>
          </button>
        </div>
      </div>
    `;
  },

  mount() {
    const pipVideo = document.getElementById('pip-video');
    const pipVideoFull = document.getElementById('pip-video-full');

    const playVideo = (url) => {
      if (pipVideo) {
        pipVideo.src = url;
        pipVideo.loop = true;
        pipVideo.play().catch(() => {});
      }
      if (pipVideoFull) {
        pipVideoFull.src = url;
        pipVideoFull.loop = true;
      }
    };

    if (App.state.recordedVideo) {
      playVideo(App.state.recordedVideo);
    } else {
      App.generateDefaultDemoVideo().then(playVideo);
    }

    // 颜色库：冷色到暖色的渐变循环
    const colorPalette = [
      { top: '#5BA3C2', mid: '#3d7a95', bot: '#2a5c73' },
      { top: '#7BAFC9', mid: '#5a8fb0', bot: '#3f7a98' },
      { top: '#9CBED0', mid: '#7aa5bd', bot: '#5a90ab' },
      { top: '#B9CDB5', mid: '#9ab89a', bot: '#7ba585' },
      { top: '#D9B99B', mid: '#c4a07d', bot: '#a88462' },
      { top: '#E8A87C', mid: '#d48d62', bot: '#b87350' },
      { top: '#E8A87C', mid: '#d48d62', bot: '#b87350' },
      { top: '#D9B99B', mid: '#c4a07d', bot: '#a88462' },
      { top: '#B9CDB5', mid: '#9ab89a', bot: '#7ba585' },
      { top: '#9CBED0', mid: '#7aa5bd', bot: '#5a90ab' },
      { top: '#7BAFC9', mid: '#5a8fb0', bot: '#3f7a98' },
    ];

    // 正确发音颜色：绿色
    const correctColor = { top: '#7BBF8A', mid: '#5aa86e', bot: '#4a9560' };

    const page = document.getElementById('follow-page');
    const statusEl = document.getElementById('follow-status');
    const feedbackBadge = document.getElementById('feedback-badge');

    let colorIndex = 0;
    let colorTransitionProgress = 0;
    let isCorrect = false;
    let correctHoldTime = 0;
    let accuracy = 0;

    const lerpColor = (c1, c2, t) => {
      const hex = (s) => parseInt(s, 16);
      const r1 = hex(c1.slice(1, 3)), g1 = hex(c1.slice(3, 5)), b1 = hex(c1.slice(5, 7));
      const r2 = hex(c2.slice(1, 3)), g2 = hex(c2.slice(3, 5)), b2 = hex(c2.slice(5, 7));
      const r = Math.round(r1 + (r2 - r1) * t);
      const g = Math.round(g1 + (g2 - g1) * t);
      const b = Math.round(b1 + (b2 - b1) * t);
      return `rgb(${r},${g},${b})`;
    };

    const getGradient = (c1, c2, t) => {
      const top = lerpColor(c1.top, c2.top, t);
      const mid = lerpColor(c1.mid, c2.mid, t);
      const bot = lerpColor(c1.bot, c2.bot, t);
      return `linear-gradient(160deg,${top} 0%,${mid} 55%,${bot} 100%)`;
    };

    const setBackgroundGradient = (gradient) => {
      if (page) page.style.background = gradient;
    };

    // 音频分析
    this.audioContext = null;
    this.analyser = null;
    this.dataArray = null;
    this.animationId = null;
    this.speechStartTime = 0;
    this.goodPronunciation = false;

    const initAudio = async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('浏览器不支持麦克风，请使用 Chrome/Safari');
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });

        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume();
        }

        const source = this.audioContext.createMediaStreamSource(stream);
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 512;
        this.analyser.smoothingTimeConstant = 0.3;
        source.connect(this.analyser);
        this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        this.mediaStream = stream;

        console.log('[follow] 麦克风初始化成功, AudioContext state:', this.audioContext.state);
        this.startAnimation();
      } catch (err) {
        console.error('[follow] 麦克风初始化失败:', err.name, err.message);
        this.startAnimation();
      }
    };

    this.startAnimation = () => {
      let lastTime = performance.now();

      const animate = (currentTime) => {
        const deltaTime = (currentTime - lastTime) / 1000;
        lastTime = currentTime;

        let volume = 0;
        let vowelEnergy = 0;
        if (this.analyser && this.dataArray) {
          this.analyser.getByteFrequencyData(this.dataArray);
          let sum = 0;
          for (let i = 0; i < this.dataArray.length; i++) {
            sum += this.dataArray[i];
          }
          volume = Math.min(sum / this.dataArray.length / 40, 1);

          const vowelStart = Math.floor(this.dataArray.length * 0.1);
          const vowelEnd = Math.floor(this.dataArray.length * 0.45);
          let vowelSum = 0;
          for (let i = vowelStart; i < vowelEnd; i++) {
            vowelSum += this.dataArray[i];
          }
          vowelEnergy = Math.min(vowelSum / (vowelEnd - vowelStart) / 40, 1);
        }

        if (volume > 0.05 && !this._audioDebugLogged) {
          this._audioDebugLogged = true;
          console.log('[follow] 麦克风已捕获声音');
        }

        const speechThreshold = 0.08;
        const isSpeaking = volume > speechThreshold;

        // 只有麦克风连接且有声音时才更新准确率
        if (this.analyser && isSpeaking && !this.goodPronunciation) {
          if (!this.speechStartTime) {
            this.speechStartTime = Date.now();
          }

          const speechDuration = (Date.now() - this.speechStartTime) / 1000;

          let rawAccuracy = 0;
          if (volume > 0.15 && speechDuration > 0.1) rawAccuracy = 30;
          if (volume > 0.25 && vowelEnergy > 0.3 && speechDuration > 0.2) rawAccuracy = 50;
          if (volume > 0.3 && vowelEnergy > 0.4 && speechDuration > 0.4) rawAccuracy = 75;
          if (volume > 0.3 && vowelEnergy > 0.4 && speechDuration > 0.6) rawAccuracy = 95;
          if (volume > 0.3 && vowelEnergy > 0.4 && speechDuration > 0.75) rawAccuracy = 100;

          accuracy += (rawAccuracy - accuracy) * 0.4;

          if (statusEl) {
            statusEl.textContent = `准确率 ${Math.round(accuracy)}%`;
          }

          const isCorrectPronunciation = volume > 0.3 && vowelEnergy > 0.4 && speechDuration > 0.75;

          if (isCorrectPronunciation && !isCorrect) {
            isCorrect = true;
            this.goodPronunciation = true;
            if (feedbackBadge) feedbackBadge.style.display = 'inline-flex';
            if (statusEl) statusEl.textContent = '准确率 100%';
            setBackgroundGradient(`linear-gradient(160deg,${correctColor.top} 0%,${correctColor.mid} 55%,${correctColor.bot} 100%)`);
          }
        } else if (!isSpeaking) {
          this.speechStartTime = 0;
          if (!this.goodPronunciation) {
            accuracy += (0 - accuracy) * 0.15;
            if (statusEl) {
              statusEl.textContent = `准确率 ${Math.round(accuracy)}%`;
            }
          }
        }

        if (!isCorrect) {
          colorTransitionProgress += deltaTime * 0.25;
          if (colorTransitionProgress >= 1) {
            colorTransitionProgress = 0;
            colorIndex = (colorIndex + 1) % colorPalette.length;
          }

          const nextIndex = (colorIndex + 1) % colorPalette.length;
          const gradient = getGradient(colorPalette[colorIndex], colorPalette[nextIndex], colorTransitionProgress);
          setBackgroundGradient(gradient);
        }

        this.animationId = requestAnimationFrame(animate);
      };

      this.animationId = requestAnimationFrame(animate);
    };

    // 暴露 initAudio 供外部重试调用
    this.initAudio = initAudio;

    initAudio();
  },

  unmount() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(t => t.stop());
      this.mediaStream = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.analyser = null;
    this.dataArray = null;
    this._audioDebugLogged = false;
  },
});
