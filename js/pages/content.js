/**
 * 训练内容
 */
App.register('content', {
  render() {
    return `
      <div class="page" style="padding-bottom:110px">
        ${App.getStatusBar()}

        <div style="padding:8px 20px 0">
          <h1 style="font-size:22px;font-weight:800;color:var(--text);margin-bottom:18px">训练内容</h1>

          <!-- 分类标签 -->
          <div class="filter-scroll" style="margin-bottom:20px">
            <div class="filter-pill active">基础发音</div>
            <div class="filter-pill inactive">词汇扩展</div>
            <div class="filter-pill inactive">短句表达</div>
            <div class="filter-pill inactive">趣味游戏</div>
          </div>

          <!-- 推荐横幅 -->
          <div style="background:var(--card);border-radius:20px;padding:18px 20px;display:flex;align-items:center;gap:14px;margin-bottom:24px">
            <div style="flex:1;min-width:0;display:flex;align-items:center;gap:14px">
              <div style="width:48px;height:48px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px -4px rgba(217,106,74,0.45)">
                <i data-lucide="star" style="width:22px;height:22px;color:#fff;fill:#fff"></i>
              </div>
              <div style="flex:1;min-width:0">
                <div style="font-size:12px;color:var(--muted);font-weight:600;margin-bottom:2px">今日推荐</div>
                <div style="font-size:17px;font-weight:800;color:var(--text);margin-bottom:2px">动物声音模仿</div>
                <div style="font-size:12px;color:var(--muted)">6 个趣味练习</div>
              </div>
            </div>
            <button onclick="App.navigate('prep')" style="width:52px;height:52px;border-radius:50%;background:var(--success);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 14px -4px rgba(79,138,120,0.45);flex-shrink:0">
              <i data-lucide="play" style="width:22px;height:22px;color:#fff;fill:#fff;margin-left:3px"></i>
            </button>
          </div>

          <!-- 单元1 -->
          <div class="card" style="padding:0;overflow:hidden;margin-bottom:20px">
            <div style="display:flex;align-items:center;gap:12px;padding:18px 20px;border-bottom:1px solid rgba(43,36,24,0.05)">
              <div style="width:4px;height:22px;background:var(--primary);border-radius:2px;flex-shrink:0"></div>
              <div style="flex:1;font-size:16px;font-weight:800;color:var(--text)">单元 1 · 元音基础</div>
              <i data-lucide="crown" style="width:20px;height:20px;color:var(--primary)"></i>
            </div>

            <div style="padding:20px;position:relative">
              <div class="path-line"></div>

              <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;margin-bottom:8px">
                <div class="lesson-circle lesson-done">
                  <i data-lucide="check" style="width:24px;height:24px;color:#fff;stroke-width:3"></i>
                </div>
                <div style="margin-top:8px;font-size:14px;font-weight:700;color:var(--text)">呃</div>
                <div style="font-size:11px;color:var(--muted);margin-top:1px">已完成</div>
              </div>

              <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;margin:8px 0">
                <div class="lesson-circle lesson-done">
                  <i data-lucide="check" style="width:24px;height:24px;color:#fff;stroke-width:3"></i>
                </div>
                <div style="margin-top:8px;font-size:14px;font-weight:700;color:var(--text)">哦</div>
              </div>

              <div onclick="App.navigate('prep')" style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;margin:8px 0;cursor:pointer">
                <div class="lesson-circle lesson-current animate-breathe">啊</div>
                <button class="continue-btn">继续</button>
              </div>

              <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;margin:8px 0">
                <div class="lesson-circle lesson-locked">
                  <i data-lucide="lock" style="width:20px;height:20px;color:var(--muted)"></i>
                </div>
                <div style="margin-top:8px;font-size:14px;font-weight:600;color:var(--muted)">咦</div>
              </div>

              <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;margin-top:8px">
                <div class="lesson-circle lesson-locked">
                  <i data-lucide="lock" style="width:20px;height:20px;color:var(--muted)"></i>
                </div>
                <div style="margin-top:8px;font-size:14px;font-weight:600;color:var(--muted)">呜</div>
              </div>
            </div>

            <div style="padding:0 20px 18px;font-size:12px;color:var(--muted);text-align:center">已完成 2/5 个元音</div>
          </div>

          <!-- 单元2（锁定） -->
          <div class="card-warm" style="opacity:0.7;padding:18px 20px">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">
              <div style="flex:1;font-size:16px;font-weight:800;color:var(--text)">单元 2 · 辅音入门</div>
              <i data-lucide="lock" style="width:18px;height:18px;color:var(--muted)"></i>
            </div>
            <div style="display:flex;justify-content:center;gap:20px">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(122,106,85,0.15);display:flex;align-items:center;justify-content:center">
                <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
              </div>
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(122,106,85,0.15);display:flex;align-items:center;justify-content:center">
                <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
              </div>
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(122,106,85,0.15);display:flex;align-items:center;justify-content:center">
                <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(p => {
          p.classList.remove('active');
          p.classList.add('inactive');
        });
        pill.classList.add('active');
        pill.classList.remove('inactive');
      });
    });
  },
});
