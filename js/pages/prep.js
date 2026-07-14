/**
 * 训练准备
 */
App.register('prep', {
  render() {
    const { phoneme, pinyin, phonemeDesc } = App.state;
    return `
      <div class="page" style="padding-bottom:40px">
        ${App.getStatusBar()}

        <!-- 装饰背景 -->
        <div class="deco-circle" style="width:180px;height:180px;background:var(--primary-light);top:120px;right:-80px;opacity:0.7"></div>
        <div class="deco-circle" style="width:140px;height:140px;background:var(--success-light);bottom:120px;left:-60px;opacity:0.6"></div>

        <!-- 顶部栏 -->
        <div style="padding:8px 20px 12px;display:flex;align-items:center;position:relative;z-index:2">
          <button onclick="App.back()" class="circle-btn-warm" style="width:40px;height:40px">
            <i data-lucide="chevron-left" style="width:22px;height:22px;color:var(--text);stroke-width:2.5"></i>
          </button>
          <div style="flex:1;text-align:center;font-size:17px;font-weight:800;color:var(--text)">今日练习</div>
          <div style="width:40px"></div>
        </div>

        <!-- 拼音+汉字 -->
        <div style="text-align:center;padding:20px 20px 28px;position:relative;z-index:2">
          <div style="position:relative;display:inline-block">
            <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(217,106,74,0.15) 0%,rgba(217,106,74,0) 70%);animation:breathe 4s ease-in-out infinite"></div>
            <div style="position:relative;z-index:1">
              <div style="font-size:28px;color:var(--muted);font-weight:500;margin-bottom:4px;font-family:'Times New Roman',Georgia,serif;font-style:italic">${pinyin}</div>
              <div class="kaiti" style="font-size:120px;font-weight:900;color:var(--text);line-height:1.1;margin:4px 0 14px">${phoneme}</div>
              <div class="pill pill-warm" style="padding:7px 14px;font-size:12px;font-weight:600">
                <i data-lucide="music-2" style="width:12px;height:12px"></i>
                <span>单元音 · ${phonemeDesc}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 流程指引 -->
        <div style="padding:0 20px 8px;position:relative;z-index:2">
          <div style="display:flex;align-items:center;gap:0;background:var(--card);border-radius:999px;padding:8px 10px">
            <div style="flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 0;background:var(--primary);border-radius:999px">
              <i data-lucide="mic" style="width:12px;height:12px;color:#fff"></i>
              <span style="font-size:10px;font-weight:700;color:#fff;white-space:nowrap">家长示范</span>
            </div>
            <i data-lucide="chevron-right" style="width:12px;height:12px;color:var(--muted);margin:0 2px;flex-shrink:0"></i>
            <div style="flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 0">
              <i data-lucide="eye" style="width:12px;height:12px;color:var(--muted)"></i>
              <span style="font-size:10px;font-weight:600;color:var(--muted);white-space:nowrap">宝宝观看</span>
            </div>
            <i data-lucide="chevron-right" style="width:12px;height:12px;color:var(--muted);margin:0 2px;flex-shrink:0"></i>
            <div style="flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 0">
              <i data-lucide="baby" style="width:12px;height:12px;color:var(--muted)"></i>
              <span style="font-size:10px;font-weight:600;color:var(--muted);white-space:nowrap">宝宝跟学</span>
            </div>
          </div>
        </div>

        <!-- 口型参考 -->
        <div style="padding:12px 20px 20px;position:relative;z-index:2">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
            <i data-lucide="smile" style="width:20px;height:20px;color:var(--primary)"></i>
            <div style="font-size:16px;font-weight:800;color:var(--text)">发音要点</div>
          </div>
          <div style="display:flex;justify-content:space-around;gap:8px">
            <div style="text-align:center;flex:1">
              <div style="width:80px;height:80px;border-radius:50%;border:3px solid var(--card);margin:0 auto 8px;overflow:hidden;background:var(--card)">
                <img src="assets/image_1_yi19x4.jpg" alt="正面" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="font-size:12px;color:var(--muted);font-weight:600">正面</div>
            </div>
            <div style="text-align:center;flex:1">
              <div style="width:80px;height:80px;border-radius:50%;border:3px solid var(--card);margin:0 auto 8px;overflow:hidden;background:var(--card)">
                <img src="assets/image_2_yi19x4.jpg" alt="侧面" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="font-size:12px;color:var(--muted);font-weight:600">侧面</div>
            </div>
            <div style="text-align:center;flex:1">
              <div style="width:80px;height:80px;border-radius:50%;border:3px solid var(--card);margin:0 auto 8px;overflow:hidden;background:var(--card)">
                <img src="assets/image_3_yi19x4.jpg" alt="闭合" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="font-size:12px;color:var(--muted);font-weight:600">闭合</div>
            </div>
          </div>
        </div>

        <!-- 提示卡片 -->
        <div style="padding:0 20px 24px;position:relative;z-index:2">
          <div class="card-warm" style="border-radius:20px;padding:18px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
              <div style="width:28px;height:28px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="lightbulb" style="width:16px;height:16px;color:var(--success)"></i>
              </div>
              <div style="font-size:13px;font-weight:700;color:var(--success)">小提示</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;padding-left:4px">
              <div style="display:flex;align-items:flex-start;gap:8px">
                <div style="width:6px;height:6px;border-radius:50%;background:var(--muted);margin-top:8px;flex-shrink:0;opacity:0.6"></div>
                <div style="font-size:13px;color:var(--muted);font-weight:500;line-height:1.5">妈妈先示范，宝宝会模仿你</div>
              </div>
              <div style="display:flex;align-items:flex-start;gap:8px">
                <div style="width:6px;height:6px;border-radius:50%;background:var(--muted);margin-top:8px;flex-shrink:0;opacity:0.6"></div>
                <div style="font-size:13px;color:var(--muted);font-weight:500;line-height:1.5">口型夸张一点，让宝宝看清</div>
              </div>
              <div style="display:flex;align-items:flex-start;gap:8px">
                <div style="width:6px;height:6px;border-radius:50%;background:var(--muted);margin-top:8px;flex-shrink:0;opacity:0.6"></div>
                <div style="font-size:13px;color:var(--muted);font-weight:500;line-height:1.5">声音拉长，保持 2 秒以上</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 按钮 -->
        <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px;position:relative;z-index:2">
          <button class="btn-primary" onclick="App.navigate('demo')">
            <i data-lucide="mic" style="width:20px;height:20px"></i>
            <span>家长先示范</span>
          </button>
          <button onclick="App.generateDefaultDemoVideo().then(() => App.navigate('follow'))" style="background:transparent;border:none;color:var(--muted);font-size:14px;font-weight:600;padding:10px;cursor:pointer;transition:color .15s;text-align:center;font-family:inherit">
            跳过示范，直接开始
          </button>
        </div>
      </div>
    `;
  },
});
