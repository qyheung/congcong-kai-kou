/**
 * 亲子对比反馈
 */
App.register('feedback', {
  render() {
    const { phoneme } = App.state;
    return `
      <div class="page" style="overflow:hidden;padding-bottom:40px">
        ${App.getStatusBar()}

        <!-- 漂浮粒子 -->
        <div class="confetti animate-drift" style="top:8%;left:10%;width:10px;height:10px;background:var(--primary-light);--dx:30px;animation-delay:0s;position:absolute;border-radius:50%"></div>
        <div class="confetti animate-drift" style="top:15%;right:8%;width:8px;height:8px;background:rgba(79,138,120,0.18);--dx:-25px;animation-delay:1.5s;position:absolute;border-radius:50%"></div>
        <div class="confetti animate-drift" style="top:30%;left:6%;width:7px;height:7px;background:var(--amber-light);--dx:20px;animation-delay:3s;position:absolute;border-radius:50%"></div>
        <div class="confetti animate-drift" style="top:45%;right:12%;width:9px;height:9px;background:var(--primary-light);--dx:-20px;animation-delay:0.8s;position:absolute;border-radius:50%"></div>

        <!-- Hero -->
        <div style="padding:20px 20px 0;display:flex;flex-direction:column;align-items:center;position:relative">
          <div style="position:relative;width:100px;height:100px;margin-bottom:20px" class="animate-pop">
            <div class="halo-ring"></div>
            <div class="halo-ring-2"></div>
            <div class="check-circle-lg">
              <i data-lucide="check" style="width:48px;height:48px;color:#fff;stroke-width:3"></i>
            </div>
            <div class="sparkle-star animate-sparkle" style="top:-8px;right:-12px;animation-delay:0s">
              <i data-lucide="star" style="width:22px;height:22px;color:var(--amber);fill:var(--amber);stroke-width:0"></i>
            </div>
            <div class="sparkle-star animate-sparkle" style="top:10px;left:-18px;animation-delay:0.8s">
              <i data-lucide="star" style="width:16px;height:16px;color:var(--amber);fill:var(--amber);stroke-width:0"></i>
            </div>
            <div class="sparkle-star animate-sparkle" style="bottom:-6px;right:-4px;animation-delay:1.6s">
              <i data-lucide="star" style="width:18px;height:18px;color:var(--amber);fill:var(--amber);stroke-width:0"></i>
            </div>
          </div>

          <h1 class="animate-pop-in" style="font-size:28px;font-weight:900;color:var(--text);text-align:center;letter-spacing:-0.5px;line-height:1.2;animation-delay:0.1s">
            和妈妈说得一样棒！
          </h1>
          <p class="animate-pop-in" style="font-size:14px;color:var(--muted);font-weight:500;text-align:center;margin-top:8px;animation-delay:0.2s">
            宝宝学会了「${phoneme}」的发音
          </p>
        </div>

        <!-- 对比卡片 -->
        <div style="padding:24px 24px 0">
          <div class="card animate-pop-in" style="animation-delay:0.25s;padding:20px">
            <div style="font-size:12px;color:var(--muted);font-weight:600;margin-bottom:16px;letter-spacing:0.5px">和妈妈比一比</div>
            <div style="display:flex;align-items:center;justify-content:space-around;position:relative">
              <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
                <span class="pill pill-primary" style="font-size:11px;padding:4px 10px">妈妈</span>
                <div style="width:64px;height:64px;border-radius:50%;overflow:hidden;flex-shrink:0;border:3px solid var(--primary);box-shadow:0 4px 12px -4px rgba(217,106,74,0.3)">
                  <img src="assets/image_1_yi19x4.jpg" alt="妈妈口型" style="width:100%;height:100%;object-fit:cover">
                </div>
                <span style="font-size:10px;color:var(--muted);font-weight:500">参考</span>
              </div>
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center">
                  <i data-lucide="heart" style="width:18px;height:18px;color:var(--success);fill:var(--success);stroke-width:0"></i>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
                <span class="pill pill-success" style="font-size:11px;padding:4px 10px">宝宝</span>
                <div style="width:64px;height:64px;border-radius:50%;overflow:hidden;flex-shrink:0;border:3px solid var(--success);box-shadow:0 4px 12px -4px rgba(79,138,120,0.3)">
                  <img src="assets/image_1_yi19x4.jpg" alt="宝宝口型" style="width:100%;height:100%;object-fit:cover">
                </div>
                <span style="font-size:10px;color:var(--success);font-weight:700;display:inline-flex;align-items:center;gap:2px">
                  <i data-lucide="check" style="width:10px;height:10px;stroke-width:3"></i>
                  很像
                </span>
              </div>
            </div>

            <!-- 相似度 -->
            <div style="margin-top:18px">
              <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px">
                <span style="font-size:12px;color:var(--muted);font-weight:600">相似度</span>
                <span style="font-size:20px;font-weight:900;color:var(--success);line-height:1">90%</span>
              </div>
              <div class="sim-track">
                <div class="sim-fill animate-fill"></div>
              </div>
              <div style="font-size:11px;color:var(--success);font-weight:600;margin-top:6px;display:flex;align-items:center;gap:4px">
                <i data-lucide="thumbs-up" style="width:12px;height:12px;stroke-width:2.5"></i>
                嘴巴张得和妈妈一样大
              </div>
            </div>
          </div>
        </div>

        <!-- 亮点卡片 -->
        <div style="padding:12px 24px 0">
          <div class="card-warm-sm animate-pop-in" style="animation-delay:0.4s">
            <div style="display:flex;align-items:center;gap:10px;padding:6px 0">
              <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
              </div>
              <span style="font-size:13px;color:var(--text);font-weight:500">声音清楚响亮</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;padding:6px 0">
              <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
              </div>
              <span style="font-size:13px;color:var(--text);font-weight:500">持续了 2 秒</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;padding:6px 0">
              <div style="width:20px;height:20px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="check" style="width:12px;height:12px;color:#fff;stroke-width:3"></i>
              </div>
              <span style="font-size:13px;color:var(--text);font-weight:500">口型到位</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;padding:8px 0 0;margin-top:8px;border-top:1px dashed rgba(43,36,24,0.08)">
              <div style="width:20px;height:20px;border-radius:50%;background:var(--amber-light);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="lightbulb" style="width:12px;height:12px;color:var(--amber);stroke-width:2.5"></i>
              </div>
              <span style="font-size:12px;color:var(--muted);font-weight:500">下次可以再长大一点点嘴巴~</span>
            </div>
          </div>
        </div>

        <!-- 按钮 -->
        <div style="padding:24px 24px 0;display:flex;flex-direction:column;gap:10px">
          <button class="btn-success animate-pop-in" onclick="App.navigate('home')" style="animation-delay:0.7s">
            <i data-lucide="check" style="width:20px;height:20px;stroke-width:2.5"></i>
            继续
          </button>
          <button class="btn-ghost animate-pop-in" onclick="App.retryFollow()" style="animation-delay:0.8s">
            <i data-lucide="rotate-ccw" style="width:18px;height:18px;stroke-width:2.5"></i>
            再试一次
          </button>
        </div>
      </div>
    `;
  },
});
