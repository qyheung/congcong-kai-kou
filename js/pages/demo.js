/**
 * 家长示范 - 前置摄像头取景
 * 镜头区为前置摄像头实时画面（非写死图片）
 */
App.register('demo', {
  render() {
    const { phoneme, pinyin } = App.state;
    return `
      <div class="page-fullscreen" style="background:linear-gradient(160deg,#D96A4A 0%,#a84a35 55%,#8a4430 100%);color:rgba(251,246,238,0.95)">

        <!-- 闪光点 -->
        <div class="sparkle-dot animate-twinkle" style="top:10%;left:10%;animation-delay:0s"></div>
        <div class="sparkle-dot animate-twinkle" style="top:16%;right:8%;animation-delay:0.6s;width:6px;height:6px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:30%;left:6%;animation-delay:1.2s;width:10px;height:10px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:50%;right:5%;animation-delay:1.8s"></div>
        <div class="sparkle-dot animate-twinkle" style="top:70%;left:8%;animation-delay:0.4s;width:6px;height:6px"></div>
        <div class="sparkle-dot animate-twinkle" style="top:85%;right:14%;animation-delay:2.2s;width:10px;height:10px"></div>

        <!-- 顶部栏 -->
        <div style="padding:48px 20px 0;display:flex;align-items:center;justify-content:space-between;flex-shrink:0">
          <button class="circle-btn" onclick="App.back()">
            <i data-lucide="chevron-left" style="width:20px;height:20px;color:#8a4430;stroke-width:2.5"></i>
          </button>
          <div class="label-pill">
            <span style="width:7px;height:7px;border-radius:50%;background:rgba(251,246,238,0.9)" class="animate-pulse-dot"></span>
            <span>妈妈示范</span>
          </div>
          <div style="width:40px"></div>
        </div>

        <!-- 居中内容 -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px 28px 20px">

          <!-- 摄像头取景区（前置摄像头实时画面） -->
          <div style="position:relative;margin-bottom:20px">
            <div style="position:absolute;inset:-14px;border-radius:50%;border:2px dashed rgba(251,246,238,0.4);animation:breathe 3s ease-in-out infinite"></div>
            <div style="position:absolute;inset:-28px;border-radius:50%;border:1.5px solid rgba(251,246,238,0.2);animation:breathe 3s ease-in-out infinite;animation-delay:0.4s"></div>
            <div class="mouth-circle animate-breathe" id="demo-camera-container">
              <video class="camera-video" id="demo-video" autoplay playsinline muted style="object-position:center 30%"></video>
              <div class="camera-placeholder" style="display:none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                <span>摄像头加载中...</span>
              </div>
            </div>
            <div style="position:absolute;bottom:-14px;left:50%;transform:translateX(-50%);background:rgba(251,246,238,0.95);color:#8a4430;font-size:10px;font-weight:700;padding:3px 12px;border-radius:999px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.2)">
              请对准这个口型
            </div>
          </div>

          <!-- 拼音+汉字 -->
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-style:italic;color:rgba(251,246,238,0.75);margin-bottom:2px;line-height:1">${pinyin}</div>
          <div class="kaiti" style="font-size:56px;font-weight:900;color:rgba(251,246,238,0.98);text-shadow:0 4px 20px rgba(0,0,0,0.2);line-height:1.1;margin-bottom:14px">${phoneme}</div>

          <!-- 指引 -->
          <div style="font-size:14px;font-weight:600;color:rgba(251,246,238,0.9);text-align:center;margin-bottom:18px">
            妈妈，请对着镜头说"${phoneme}——"
          </div>

          <!-- 提示卡片 -->
          <div class="tip-card">
            <div class="tip-row">
              <div class="tip-dot"></div>
              <span>慢慢说，让宝宝看清你的嘴巴</span>
            </div>
            <div class="tip-row">
              <div class="tip-dot"></div>
              <span>声音拉长，保持 2 秒以上</span>
            </div>
            <div class="tip-row">
              <div class="tip-dot"></div>
              <span>口型夸张一点，宝宝更容易模仿</span>
            </div>
          </div>
        </div>

        <!-- 底部控制 -->
        <div style="padding:0 28px calc(36px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;flex-shrink:0">

          <!-- 波形 -->
          <div id="demo-wave" style="display:flex;align-items:flex-end;gap:3px;height:32px;margin-bottom:16px">
            <div class="wave-bar animate-wave" style="height:10px;animation-delay:0s"></div>
            <div class="wave-bar animate-wave" style="height:18px;animation-delay:0.08s"></div>
            <div class="wave-bar animate-wave" style="height:26px;animation-delay:0.16s"></div>
            <div class="wave-bar animate-wave" style="height:30px;animation-delay:0.24s"></div>
            <div class="wave-bar animate-wave" style="height:22px;animation-delay:0.32s"></div>
            <div class="wave-bar animate-wave" style="height:14px;animation-delay:0.4s"></div>
            <div class="wave-bar animate-wave" style="height:26px;animation-delay:0.48s"></div>
            <div class="wave-bar animate-wave" style="height:22px;animation-delay:0.56s"></div>
            <div class="wave-bar animate-wave" style="height:14px;animation-delay:0.64s"></div>
            <div class="wave-bar animate-wave" style="height:8px;animation-delay:0.72s"></div>
          </div>

          <button class="record-btn animate-breathe" id="demo-record-btn">
            <span class="record-halo animate-recording"></span>
            <i data-lucide="mic" style="width:30px;height:30px;color:#D96A4A;position:relative;z-index:1;stroke-width:2.5"></i>
          </button>
          <div id="demo-record-label" style="font-size:15px;font-weight:700;color:rgba(251,246,238,0.95);margin-top:12px">按住 说话</div>
          <div id="demo-record-sub" style="font-size:11px;color:rgba(251,246,238,0.5);margin-top:3px">松开结束，说给宝宝听</div>

          <button class="btn-text" onclick="App.generateDefaultDemoVideo().then(() => App.navigate('follow'))" style="margin-top:10px;color:rgba(251,246,238,0.5)">
            跳过示范
          </button>
        </div>
      </div>
    `;
  },

  mount() {
    // 启动前置摄像头
    const videoEl = document.getElementById('demo-video');
    if (videoEl) {
      CameraManager.start([videoEl]);
    }

    // 录音按钮交互：按住说话，松开跳转
    const btn = document.getElementById('demo-record-btn');
    const label = document.getElementById('demo-record-label');
    const sub = document.getElementById('demo-record-sub');
    let isRecording = false;
    let mediaRecorder = null;
    let recordedChunks = [];
    let timerInterval = null;
    let startTime = 0;

    const formatTime = (ms) => {
      const totalSeconds = Math.floor(ms / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const startRec = (e) => {
      e.preventDefault();
      isRecording = true;
      btn.style.transform = 'scale(1.1)';
      btn.style.background = 'rgba(217,106,74,0.9)';
      if (sub) sub.textContent = '松开结束';

      // 显示计时器
      startTime = Date.now();
      if (label) {
        label.textContent = formatTime(0);
        timerInterval = setInterval(() => {
          const elapsed = Date.now() - startTime;
          label.textContent = formatTime(elapsed);
        }, 100);
      }

      if (CameraManager.stream) {
        recordedChunks = [];
        let mimeType = 'video/webm';
        if (MediaRecorder.isTypeSupported('video/mp4')) {
          mimeType = 'video/mp4';
        } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
          mimeType = 'video/webm;codecs=vp9';
        }
        mediaRecorder = new MediaRecorder(CameraManager.stream, { mimeType });
        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            recordedChunks.push(event.data);
          }
        };
        mediaRecorder.onstop = () => {
          const blob = new Blob(recordedChunks, { type: mimeType });
          const url = URL.createObjectURL(blob);
          App.state.recordedVideo = url;
        };
        mediaRecorder.start();
      }
    };

    const endRec = (e) => {
      if (!isRecording) return;
      e.preventDefault();
      isRecording = false;
      btn.style.transform = '';
      btn.style.background = '';
      if (label) label.textContent = '按住 说话';
      if (sub) sub.textContent = '松开结束，说给宝宝听';

      // 隐藏计时器
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }

      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
      setTimeout(() => App.navigate('check'), 200);
    };

    if (btn) {
      btn.addEventListener('mousedown', startRec);
      btn.addEventListener('mouseup', endRec);
      btn.addEventListener('mouseleave', endRec);
      btn.addEventListener('touchstart', startRec, { passive: false });
      btn.addEventListener('touchend', endRec, { passive: false });
    }
  },

  unmount() {
    CameraManager.stop();
  },
});
