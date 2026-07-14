/**
 * 示范检查
 */
App.register('check', {
  render() {
    return `
      <div class="page" style="overflow:hidden;padding-bottom:calc(32px + env(safe-area-inset-bottom))">
        ${App.getStatusBar()}

        <!-- 顶部栏 -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 20px 0">
          <button class="circle-btn-warm" onclick="App.back()" style="width:36px;height:36px">
            <i data-lucide="chevron-left" style="width:18px;height:18px;color:var(--text)"></i>
          </button>
          <h1 style="font-size:17px;font-weight:800;color:var(--text);margin:0">示范检查</h1>
          <div style="width:36px"></div>
        </div>

        <!-- 进度条 -->
        <div class="progress-track" style="height:4px;margin:14px 20px 0">
          <div class="progress-fill" style="width:33%"></div>
        </div>

        <!-- Hero -->
        <div style="display:flex;flex-direction:column;align-items:center;margin-top:48px;position:relative;padding:0 24px">
          <div class="sparkle-star animate-sparkle" style="top:-10px;left:40px;animation-delay:0s">
            <i data-lucide="star" style="width:18px;height:18px;color:var(--amber);fill:var(--amber)"></i>
          </div>
          <div class="sparkle-star animate-sparkle" style="top:20px;right:30px;animation-delay:0.6s">
            <i data-lucide="star" style="width:14px;height:14px;color:var(--primary);fill:var(--primary)"></i>
          </div>
          <div class="sparkle-star animate-sparkle" style="top:80px;left:20px;animation-delay:1.2s">
            <i data-lucide="sparkles" style="width:16px;height:16px;color:var(--success)"></i>
          </div>

          <div style="position:relative;width:120px;height:120px;display:flex;align-items:center;justify-content:center">
            <div class="animate-halo-pulse" style="position:absolute;inset:-12px;border-radius:50%;background:radial-gradient(circle,rgba(79,138,120,0.2) 0%,transparent 70%)"></div>
            <div class="animate-breathe" style="position:absolute;inset:-4px;border-radius:50%;border:3px solid rgba(79,138,120,0.2)"></div>
            <div class="animate-pop" style="width:120px;height:120px;border-radius:50%;background:linear-gradient(135deg,var(--success) 0%,var(--success-dark) 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px -8px rgba(79,138,120,0.4);position:relative;z-index:2">
              <i data-lucide="check" style="width:52px;height:52px;color:#fff;stroke-width:3"></i>
            </div>
          </div>

          <h2 class="animate-pop" style="font-size:30px;font-weight:900;color:var(--text);margin-top:24px;letter-spacing:-0.5px">示范很棒！</h2>
          <p style="font-size:14px;color:var(--muted);text-align:center;margin-top:8px;line-height:1.5">口型清晰，声音洪亮，宝宝可以看啦</p>
        </div>

        <!-- 检查卡片 -->
        <div class="card" style="padding:20px;margin:28px 24px 0">
          <p style="font-size:12px;color:var(--muted);font-weight:600;margin-bottom:12px;letter-spacing:0.5px">示范质量</p>
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0">
            <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
            </div>
            <span style="font-size:14px;color:var(--text);font-weight:500">口型清晰可见</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0">
            <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
            </div>
            <span style="font-size:14px;color:var(--text);font-weight:500">声音洪亮稳定</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0">
            <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
            </div>
            <span style="font-size:14px;color:var(--text);font-weight:500">时长合适（2.5秒）</span>
          </div>
          <div style="height:1px;background:var(--border);margin:12px 0"></div>
          <div style="display:flex;align-items:flex-start;gap:10px;padding:4px 0">
            <div style="width:22px;height:22px;border-radius:50%;background:var(--amber-light);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">
              <i data-lucide="lightbulb" style="width:12px;height:12px;color:var(--amber)"></i>
            </div>
            <p style="font-size:13px;color:var(--muted);line-height:1.5;flex:1">给宝宝看的时候，可以稍微放慢速度</p>
          </div>
        </div>

        <!-- 吉祥物卡片 -->
        <div class="card-warm-sm" style="margin:12px 24px 0;display:flex;align-items:center;gap:12px">
          <img src="assets/image_0_yi19x4.jpg" alt="聪聪" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;background:var(--white)">
          <div style="flex:1">
            <p style="font-size:13px;color:var(--text);font-weight:700;line-height:1.5">宝宝要开始模仿妈妈啦！</p>
          </div>
          <i data-lucide="heart" style="width:18px;height:18px;color:var(--primary);flex-shrink:0"></i>
        </div>

        <div style="height:28px"></div>

        <!-- 按钮 -->
        <div style="padding:0 24px;display:flex;flex-direction:column;gap:12px">
          <button class="btn-primary" onclick="App.navigate('follow')">
            <span>给宝宝看</span>
            <span style="font-size:18px">👶</span>
            <i data-lucide="arrow-right" style="width:18px;height:18px;margin-left:2px"></i>
          </button>
          <button class="btn-text" onclick="App.navigate('demo')" style="width:100%;font-size:14px;color:var(--muted);padding:10px">
            <i data-lucide="rotate-ccw" style="width:14px;height:14px"></i>
            <span>重录一次</span>
          </button>
        </div>
      </div>
    `;
  },
});
