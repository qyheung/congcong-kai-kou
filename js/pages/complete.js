/**
 * 训练完成
 */
App.register('complete', {
  render() {
    const { babyName, streak } = App.state;
    const confettiColors = ['var(--primary)', 'var(--success)', 'var(--amber)', 'var(--card)'];
    const confetti = [10, 25, 45, 65, 82, 92, 18, 72].map((left, i) =>
      `<div class="confetti" style="left:${left}%;background:${confettiColors[i % 4]};animation-duration:${4.2 + (i % 3) * 0.4}s;animation-delay:${0.1 + i * 0.15}s;width:${6 + (i % 3) * 2}px;height:${6 + (i % 3) * 2}px;${i % 2 ? 'border-radius:50%' : ''}"></div>`
    ).join('');

    return `
      <div class="page" style="padding:0 24px 30px;overflow:hidden">
        ${confetti}
        ${App.getStatusBar()}

        <!-- Hero: 吉祥物+阳光光环+奖章 -->
        <div style="display:flex;flex-direction:column;align-items:center;padding:12px 0 4px;position:relative">
          <div style="position:relative;width:200px;height:200px;display:flex;align-items:center;justify-content:center;margin-bottom:14px" class="animate-pop" style2="animation-delay:0.1s">
            <svg style="position:absolute;inset:-40px;animation:sun-spin 40s linear infinite;opacity:0.35" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#D96A4A" stroke-width="2.5" stroke-linecap="round">
                <line x1="140" y1="10" x2="140" y2="30"/><line x1="140" y1="250" x2="140" y2="270"/>
                <line x1="10" y1="140" x2="30" y2="140"/><line x1="250" y1="140" x2="270" y2="140"/>
                <line x1="48" y1="48" x2="62" y2="62"/><line x1="218" y1="218" x2="232" y2="232"/>
                <line x1="48" y1="232" x2="62" y2="218"/><line x1="218" y1="62" x2="232" y2="48"/>
              </g>
            </svg>
            <div style="position:absolute;inset:-20px;border-radius:50%;background:radial-gradient(circle,rgba(217,106,74,0.25) 0%,rgba(217,106,74,0.12) 40%,transparent 70%);animation:breathe 4s ease-in-out infinite"></div>
            <div style="position:absolute;inset:-30px;border-radius:50%;border:2px solid rgba(217,106,74,0.2);animation:halo-expand 3s ease-out infinite"></div>
            <div style="position:absolute;inset:-40px;border-radius:50%;border:1.5px solid rgba(200,146,58,0.18);animation:halo-expand 3s ease-out infinite;animation-delay:1s"></div>
            <img src="assets/image_0_yi19x4.jpg" alt="聪聪" style="width:132px;height:132px;border-radius:50%;object-fit:cover;box-shadow:0 12px 32px -8px rgba(217,106,74,0.4),inset 0 2px 0 rgba(255,255,255,0.2);position:relative;z-index:2;border:4px solid #fff" class="animate-breathe">
            <!-- 奖章 -->
            <div class="animate-medal" style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);z-index:3;display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 6px 14px rgba(200,146,58,0.4))">
              <div style="width:36px;height:18px;position:relative;margin-bottom:-3px">
                <div style="position:absolute;top:0;left:4px;width:14px;height:18px;background:var(--primary);border-radius:2px 2px 0 0;transform:rotate(-8deg)"></div>
                <div style="position:absolute;top:0;right:4px;width:14px;height:18px;background:var(--primary-dark);border-radius:2px 2px 0 0;transform:rotate(8deg)"></div>
              </div>
              <div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(145deg,#f0c562,#C8923A);display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:inset 0 2px 3px rgba(255,255,255,0.5),inset 0 -2px 3px rgba(0,0,0,0.1)">
                <i data-lucide="star" style="width:22px;height:22px;color:#fff;fill:#fff;stroke-width:1"></i>
              </div>
            </div>
            <div class="sparkle-star animate-sparkle" style="top:-4px;right:24px;animation-delay:0.6s">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--amber)" stroke="var(--amber)" stroke-width="1.3" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div class="sparkle-star animate-sparkle" style="top:36px;left:4px;animation-delay:1s">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--primary)" stroke="var(--primary)" stroke-width="1.3" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div class="sparkle-star animate-sparkle" style="bottom:60px;right:-8px;animation-delay:1.4s">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--success)" stroke="var(--success)" stroke-width="1.3" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
          </div>

          <h1 class="animate-pop" style="font-size:34px;font-weight:900;color:var(--text);text-align:center;line-height:1.1;letter-spacing:-0.5px;animation-delay:0.3s">和妈妈一起完成啦！</h1>
          <p class="animate-pop" style="font-size:14px;color:var(--muted);text-align:center;margin-top:8px;font-weight:500;animation-delay:0.45s">${babyName}今天又和妈妈学会了一个音</p>

          <div style="display:inline-flex;align-items:center;gap:7px;background:var(--primary);color:#fff;padding:8px 16px;border-radius:999px;font-weight:800;font-size:13px;margin-top:16px;box-shadow:0 6px 18px -6px rgba(217,106,74,0.5);animation-delay:0.6s">
            <i data-lucide="flame" style="width:16px;height:16px;fill:#fff;stroke:#fff;stroke-width:0"></i>
            <span>和妈妈一起练了 ${streak} 天</span>
          </div>
        </div>

        <!-- 统计条 -->
        <div class="animate-pop" style="width:100%;background:var(--card);border-radius:20px;padding:14px 8px;display:flex;align-items:center;margin-top:16px;animation-delay:0.75s">
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px">
            <div style="width:34px;height:34px;border-radius:50%;background:var(--primary-light);display:flex;align-items:center;justify-content:center">
              <i data-lucide="clock" style="width:17px;height:17px;color:var(--primary)"></i>
            </div>
            <div style="font-size:17px;font-weight:800;color:var(--text);line-height:1">3 分钟</div>
            <div style="font-size:11px;color:var(--muted);font-weight:500">练习时长</div>
          </div>
          <div style="width:1px;height:40px;background:rgba(43,36,24,0.08)"></div>
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px">
            <div style="width:34px;height:34px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center">
              <i data-lucide="target" style="width:17px;height:17px;color:var(--success)"></i>
            </div>
            <div style="font-size:17px;font-weight:800;color:var(--text);line-height:1">5 次</div>
            <div style="font-size:11px;color:var(--muted);font-weight:500">命中目标</div>
          </div>
          <div style="width:1px;height:40px;background:rgba(43,36,24,0.08)"></div>
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px">
            <div style="width:34px;height:34px;border-radius:50%;background:var(--amber-light);display:flex;align-items:center;justify-content:center">
              <i data-lucide="star" style="width:17px;height:17px;color:var(--amber);fill:var(--amber);stroke-width:0"></i>
            </div>
            <div style="font-size:17px;font-weight:800;color:var(--text);line-height:1">优秀</div>
            <div style="font-size:11px;color:var(--muted);font-weight:500">本次评级</div>
          </div>
        </div>

        <!-- 成就横幅 -->
        <div class="animate-pop" style="width:100%;background:var(--success);border-radius:20px;padding:14px 16px;display:flex;align-items:center;gap:12px;margin-top:12px;position:relative;overflow:hidden;box-shadow:0 8px 20px -8px rgba(79,138,120,0.4);animation-delay:0.9s">
          <div style="width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;flex-shrink:0">
            <span style="font-size:20px;line-height:1">🏆</span>
          </div>
          <div>
            <div style="color:#fff;font-weight:800;font-size:14px">坚持小达人</div>
            <div style="color:rgba(255,255,255,0.85);font-size:12px;margin-top:1px;font-weight:500">徽章解锁！已坚持练习 ${streak} 天</div>
          </div>
        </div>

        <!-- 按钮 -->
        <div class="animate-pop" style="margin-top:20px;display:flex;flex-direction:column;gap:4px;align-items:center;animation-delay:1.2s">
          <button class="btn-success" onclick="App.navigate('home')" style="max-width:280px">
            <i data-lucide="check" style="width:19px;height:19px"></i>
            <span>完成</span>
          </button>
          <button class="btn-text" onclick="App.navigate('profile')">
            <span>查看成长记录</span>
            <i data-lucide="chevron-right" style="width:14px;height:14px"></i>
          </button>
        </div>
      </div>
    `;
  },
});
