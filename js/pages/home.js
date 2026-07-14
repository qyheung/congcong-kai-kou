/**
 * 每日康复 - 首页
 */
App.register('home', {
  render() {
    const { babyName, streak } = App.state;
    return `
      <div class="page" style="padding-bottom:110px">
        ${App.getStatusBar()}

        <!-- 装饰圆 -->
        <div class="deco-circle" style="width:200px;height:200px;background:var(--card);top:80px;right:-80px;opacity:0.6"></div>
        <div class="deco-circle" style="width:120px;height:120px;background:rgba(217,106,74,0.08);top:260px;left:-40px"></div>

        <!-- 问候行 -->
        <div style="padding:8px 20px 20px;display:flex;align-items:center;gap:12px;position:relative;z-index:2">
          <img src="assets/image_0_yi19x4.jpg" alt="聪聪" style="width:44px;height:44px;border-radius:50%;object-fit:cover;background:var(--card);border:3px solid var(--white);box-shadow:var(--shadow)">
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:800;color:var(--text);line-height:1.2">${babyName}，早上好</div>
            <div style="font-size:13px;color:var(--muted);margin-top:2px;font-weight:500">今天也要开心练习呀</div>
          </div>
          <div class="pill pill-primary" style="padding:8px 12px;font-size:13px">
            <span>🔥</span>
            <span>${streak}天</span>
          </div>
        </div>

        <!-- Hero 卡片 -->
        <div style="padding:0 20px 24px;position:relative;z-index:2">
          <div class="card" style="text-align:center;padding:24px 20px 28px;position:relative;overflow:hidden">
            <div class="deco-circle" style="width:140px;height:140px;background:var(--primary-light);top:-50px;right:-40px;opacity:1"></div>
            <div class="deco-circle" style="width:80px;height:80px;background:var(--success-light);bottom:-20px;left:-20px;opacity:1"></div>
            <div style="position:relative;z-index:1">
              <div style="width:100px;height:100px;margin:0 auto 16px;border-radius:50%;overflow:hidden;background:var(--card);box-shadow:0 8px 24px -8px rgba(217,106,74,0.3)" class="animate-float">
                <img src="assets/image_0_yi19x4.jpg" alt="聪聪" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="background:var(--card);border-radius:20px;padding:12px 16px;display:inline-block;margin-bottom:20px;position:relative;max-width:100%">
                <div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid var(--card)"></div>
                <div style="font-size:15px;font-weight:600;color:var(--text)">准备好和聪聪一起练习了吗？</div>
              </div>
              <button class="btn-primary" onclick="App.navigate('prep')">
                <span>开始今日练习</span>
                <i data-lucide="arrow-right" style="width:18px;height:18px"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- 今日任务 -->
        <div style="padding:0 20px 14px;position:relative;z-index:2">
          <div style="font-size:18px;font-weight:800;color:var(--text);margin-bottom:12px">今日任务</div>
          <div class="card-warm" style="border-radius:20px;padding:16px 18px;display:flex;align-items:center;gap:14px">
            <div style="flex:1;min-width:0">
              <div style="font-size:15px;font-weight:700;color:var(--text);margin-bottom:10px">啊音练习 · 单元音</div>
              <div class="progress-track" style="margin-bottom:8px">
                <div class="progress-fill" style="width:66%"></div>
              </div>
              <div style="font-size:12px;color:var(--muted);font-weight:500">已完成 2/3 组</div>
            </div>
            <button onclick="App.navigate('prep')" style="background:var(--primary);color:#fff;border:none;border-radius:999px;padding:10px 20px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 4px 12px -4px rgba(217,106,74,0.4);transition:transform .15s;flex-shrink:0;font-family:inherit" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform='scale(1)'">
              继续
            </button>
          </div>
        </div>

        <!-- 快捷入口 -->
        <div style="padding:10px 20px 20px;position:relative;z-index:2">
          <div style="font-size:18px;font-weight:800;color:var(--text);margin-bottom:12px">快捷入口</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div class="card" onclick="App.navigate('library')" style="padding:18px 16px;border-radius:20px;cursor:pointer;transition:transform .15s" onmousedown="this.style.transform='scale(0.97)'" onmouseup="this.style.transform='scale(1)'">
              <div style="width:44px;height:44px;border-radius:14px;background:var(--success-light);display:flex;align-items:center;justify-content:center;margin-bottom:12px">
                <i data-lucide="book-open" style="width:22px;height:22px;color:var(--success)"></i>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">发音库</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px;font-weight:500">所有发音素材</div>
            </div>
            <div class="card" onclick="App.navigate('prep')" style="padding:18px 16px;border-radius:20px;cursor:pointer;transition:transform .15s" onmousedown="this.style.transform='scale(0.97)'" onmouseup="this.style.transform='scale(1)'">
              <div style="width:44px;height:44px;border-radius:14px;background:var(--primary-light);display:flex;align-items:center;justify-content:center;margin-bottom:12px">
                <i data-lucide="rotate-ccw" style="width:22px;height:22px;color:var(--primary)"></i>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">再练一次</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px;font-weight:500">巩固昨日内容</div>
            </div>
            <div class="card" onclick="App.navigate('profile')" style="padding:18px 16px;border-radius:20px;cursor:pointer;transition:transform .15s;grid-column:1/-1" onmousedown="this.style.transform='scale(0.97)'" onmouseup="this.style.transform='scale(1)'">
              <div style="width:44px;height:44px;border-radius:14px;background:var(--card);display:flex;align-items:center;justify-content:center;margin-bottom:12px">
                <i data-lucide="trending-up" style="width:22px;height:22px;color:var(--text)"></i>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">成长记录</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px;font-weight:500">查看进步轨迹</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
});
