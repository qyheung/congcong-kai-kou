/**
 * 个人成长
 */
App.register('profile', {
  render() {
    return `
      <div class="page" style="padding-bottom:110px">
        <!-- 渐变头部 -->
        <div class="header-gradient">
          <div class="deco-circle" style="width:140px;height:140px;top:-40px;right:-30px;background:rgba(255,248,235,0.10)"></div>
          <div class="deco-circle" style="width:80px;height:80px;top:60px;left:-20px;background:rgba(255,248,235,0.08)"></div>
          <div class="deco-circle" style="width:40px;height:40px;top:120px;right:40px;background:rgba(255,248,235,0.12)"></div>

          ${App.getStatusBar(true)}

          <div style="display:flex;flex-direction:column;align-items:center;padding:8px 20px 0;position:relative;z-index:2">
            <img src="assets/image_4_yi19x4.jpg" alt="暖暖" style="width:88px;height:88px;border-radius:50%;object-fit:cover;border:3px solid #FBF6EE;box-shadow:0 8px 24px -8px rgba(0,0,0,0.25);margin-bottom:12px">
            <div style="font-size:22px;font-weight:800;color:#FBF6EE;margin-bottom:4px">${App.state.babyName}</div>
            <div style="font-size:13px;color:rgba(255,248,235,0.7);margin-bottom:14px">1岁2个月</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
              <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;background:rgba(255,248,235,0.2);color:#FBF6EE;font-size:11px;font-weight:600">人工耳蜗</span>
              <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;background:rgba(255,248,235,0.9);color:var(--text);font-size:11px;font-weight:700">下次随访 8月15日</span>
            </div>
          </div>
        </div>

        <!-- 统计条 -->
        <div style="padding:0 20px;margin-top:-24px;position:relative;z-index:4">
          <div class="card" style="padding:18px 12px;display:flex;align-items:stretch">
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--primary-light);display:flex;align-items:center;justify-content:center">
                <i data-lucide="flame" style="width:20px;height:20px;color:var(--primary)"></i>
              </div>
              <div style="font-size:20px;font-weight:800;color:var(--text);line-height:1">3天</div>
              <div style="font-size:11px;color:var(--muted);white-space:nowrap;line-height:1.2;text-align:center">本周训练</div>
            </div>
            <div style="width:1px;background:var(--card);align-self:stretch;margin:4px 0"></div>
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center">
                <i data-lucide="trending-up" style="width:20px;height:20px;color:var(--success)"></i>
              </div>
              <div style="font-size:20px;font-weight:800;color:var(--text);line-height:1">28次</div>
              <div style="font-size:11px;color:var(--muted);white-space:nowrap;line-height:1.2;text-align:center">累计次数</div>
            </div>
            <div style="width:1px;background:var(--card);align-self:stretch;margin:4px 0"></div>
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center">
                <i data-lucide="mic" style="width:20px;height:20px;color:var(--text)"></i>
              </div>
              <div style="font-size:20px;font-weight:800;color:var(--text);line-height:1">15次</div>
              <div style="font-size:11px;color:var(--muted);white-space:nowrap;line-height:1.2;text-align:center">发声次数</div>
            </div>
          </div>
        </div>

        <!-- 内容区 -->
        <div style="padding:24px 20px 0">
          <!-- 声音发育 -->
          <div class="section-title"><span>声音发育</span></div>
          <div class="card" style="margin-bottom:24px;padding:16px">
            <canvas id="growth-chart" width="330" height="120"></canvas>
            <div style="display:flex;align-items:center;gap:6px;font-size:13px;color:var(--success);font-weight:600;margin-top:8px">
              <i data-lucide="arrow-up" style="width:16px;height:16px"></i>
              <span>发声频率持续提升</span>
            </div>
          </div>

          <!-- 最近训练 -->
          <div class="section-title">
            <span>最近训练</span>
            <a href="#" onclick="event.preventDefault();App.toast('功能正在开发')" style="font-size:13px;font-weight:600;color:var(--primary);text-decoration:none">查看全部</a>
          </div>
          <div class="card" style="padding:4px 20px;margin-bottom:24px">
            <div class="list-row">
              <div style="width:10px;height:10px;border-radius:50%;background:var(--primary);flex-shrink:0"></div>
              <div style="flex:1;min-width:0">
                <div style="font-size:14px;font-weight:600;color:var(--text)">「啊」×3次</div>
                <div style="font-size:12px;color:var(--muted);margin-top:2px">今天 09:30</div>
              </div>
              <div style="font-size:15px;font-weight:800;color:var(--primary)">85分</div>
            </div>
            <div class="list-row">
              <div style="width:10px;height:10px;border-radius:50%;background:var(--muted);flex-shrink:0;opacity:0.5"></div>
              <div style="flex:1;min-width:0">
                <div style="font-size:14px;font-weight:600;color:var(--text)">「啊」×2次</div>
                <div style="font-size:12px;color:var(--muted);margin-top:2px">昨天 10:00</div>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--muted)">72分</div>
            </div>
            <div class="list-row">
              <div style="width:10px;height:10px;border-radius:50%;background:var(--muted);flex-shrink:0;opacity:0.5"></div>
              <div style="flex:1;min-width:0">
                <div style="font-size:14px;font-weight:600;color:var(--text)">「哦」×1次</div>
                <div style="font-size:12px;color:var(--muted);margin-top:2px">7月9日</div>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--muted)">68分</div>
            </div>
          </div>

          <!-- 康复师 -->
          <div class="section-title"><span>我的康复师</span></div>
          <div class="card" style="padding:4px 20px;margin-bottom:24px">
            <div class="list-row" style="border-bottom:0">
              <div style="width:42px;height:42px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="user" style="width:22px;height:22px;color:var(--success)"></i>
              </div>
              <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">
                  <span style="font-size:15px;font-weight:700;color:var(--text)">张老师</span>
                  <span class="pill pill-success" style="font-size:10px">已绑定</span>
                </div>
                <div style="font-size:12px;color:var(--muted)">上次同步 今天 08:30</div>
              </div>
              <div class="toggle" id="therapist-toggle">
                <div class="toggle-knob" style="transform:translateX(18px)"></div>
              </div>
            </div>
          </div>

          <!-- 设置列表 -->
          <div class="card" style="padding:4px 20px;margin-top:24px">
            <div class="list-row" style="cursor:pointer" onclick="App.toast('功能正在开发')">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--primary-light);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="calendar" style="width:18px;height:18px;color:var(--primary)"></i>
              </div>
              <div style="flex:1;font-size:15px;font-weight:600;color:var(--text)">训练记录</div>
              <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
            </div>
            <div class="list-row" style="cursor:pointer" onclick="App.toast('功能正在开发')">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="file-text" style="width:18px;height:18px;color:var(--success)"></i>
              </div>
              <div style="flex:1;font-size:15px;font-weight:600;color:var(--text)">成长报告</div>
              <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
            </div>
            <div class="list-row" style="cursor:pointer" onclick="App.toast('功能正在开发')">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="lock" style="width:18px;height:18px;color:var(--muted)"></i>
              </div>
              <div style="flex:1;font-size:15px;font-weight:600;color:var(--text)">隐私与数据</div>
              <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
            </div>
            <div class="list-row" style="cursor:pointer;border-bottom:0" onclick="App.toast('功能正在开发')">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="settings" style="width:18px;height:18px;color:var(--muted)"></i>
              </div>
              <div style="flex:1;font-size:15px;font-weight:600;color:var(--text)">设置</div>
              <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    // 绘制折线图
    const canvas = document.getElementById('growth-chart');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const padding = { top: 20, right: 15, bottom: 25, left: 25 };
      const chartWidth = width - padding.left - padding.right;
      const chartHeight = height - padding.top - padding.bottom;

      ctx.clearRect(0, 0, width, height);

      const labels = ['W1', 'W2', 'W3', 'W4'];
      const data = [30, 48, 68, 90];
      const maxValue = 100;

      ctx.strokeStyle = 'rgba(43,36,24,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = padding.top + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
      }

      const points = data.map((value, index) => ({
        x: padding.left + (chartWidth / (labels.length - 1)) * index,
        y: padding.top + chartHeight - (value / maxValue) * chartHeight
      }));

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const cpX = (points[i - 1].x + points[i].x) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, cpX, (points[i - 1].y + points[i].y) / 2);
      }
      ctx.quadraticCurveTo(points[points.length - 1].x, points[points.length - 1].y, points[points.length - 1].x, points[points.length - 1].y);

      const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
      gradient.addColorStop(0, 'rgba(217,106,74,0.25)');
      gradient.addColorStop(1, 'rgba(217,106,74,0)');

      ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
      ctx.lineTo(points[0].x, height - padding.bottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const cpX = (points[i - 1].x + points[i].x) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, cpX, (points[i - 1].y + points[i].y) / 2);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
      ctx.strokeStyle = '#D96A4A';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      points.forEach((point, index) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#D96A4A';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (index === points.length - 1) {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 10, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(217,106,74,0.1)';
          ctx.fill();
        }
      });

      ctx.fillStyle = '#7A6A55';
      ctx.font = '11px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      labels.forEach((label, index) => {
        const x = padding.left + (chartWidth / (labels.length - 1)) * index;
        ctx.fillText(label, x, height - 8);
      });
    }

    // 康复师开关切换
    const toggle = document.getElementById('therapist-toggle');
    if (toggle) {
      const knob = toggle.querySelector('.toggle-knob');
      let on = true;
      toggle.addEventListener('click', () => {
        on = !on;
        if (on) {
          toggle.style.background = 'var(--success)';
          knob.style.transform = 'translateX(18px)';
        } else {
          toggle.style.background = 'var(--card)';
          knob.style.transform = 'translateX(0)';
        }
      });
    }
  },
});
