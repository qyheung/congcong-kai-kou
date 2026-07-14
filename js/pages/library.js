/**
 * 发音资源库
 */
App.register('library', {
  render() {
    return `
      <div class="page" style="padding-bottom:110px">
        ${App.getStatusBar()}

        <div style="padding:8px 20px 0">
          <!-- 标题行 -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
            <h1 style="font-size:22px;font-weight:800;color:var(--text)">发音库</h1>
            <img src="assets/image_0_yi19x4.jpg" alt="聪聪" style="width:40px;height:40px;border-radius:50%;object-fit:cover;box-shadow:var(--shadow)">
          </div>

          <!-- 搜索 -->
          <div class="search-wrap" style="margin-bottom:16px">
            <i data-lucide="search" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
            <input type="text" class="search-input" placeholder="搜索发音、字词...">
          </div>

          <!-- 筛选标签 -->
          <div class="filter-scroll" style="margin-bottom:24px">
            <div class="filter-pill active" data-filter="all">全部</div>
            <div class="filter-pill inactive" data-filter="元音">元音</div>
            <div class="filter-pill inactive" data-filter="辅音">辅音</div>
            <div class="filter-pill inactive" data-filter="词语">词语</div>
            <div class="filter-pill inactive" data-filter="句子">句子</div>
            <div class="filter-pill inactive" data-filter="儿歌">儿歌</div>
          </div>

          <!-- 元音区 -->
          <div class="library-section" data-category="元音">
            <div class="section-accent">
              <h2 style="font-size:17px;font-weight:800;color:var(--text)">元音</h2>
            </div>
            <div class="card" style="padding:4px 20px;margin-bottom:24px">
              <div class="list-row" onclick="App.navigate('prep', {phoneme:'啊', pinyin:'ā', phonemeDesc:'嘴巴自然张开'})" style="cursor:pointer">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="play" style="width:16px;height:16px;color:#fff;fill:#fff;margin-left:2px"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">啊 <span style="font-weight:500;color:var(--muted);font-size:15px">ā</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">元音 · 嘴巴自然张开</div>
                </div>
                <span class="pill pill-primary" style="flex-shrink:0">元音</span>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
              <div class="list-row" onclick="App.navigate('prep', {phoneme:'哦', pinyin:'ó', phonemeDesc:'嘴巴圆圆'})" style="cursor:pointer">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="play" style="width:16px;height:16px;color:#fff;fill:#fff;margin-left:2px"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">哦 <span style="font-weight:500;color:var(--muted);font-size:15px">ó</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">元音 · 嘴巴圆圆</div>
                </div>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
              <div class="list-row" onclick="App.navigate('prep', {phoneme:'呃', pinyin:'è', phonemeDesc:'嘴巴微张'})" style="cursor:pointer">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="play" style="width:16px;height:16px;color:#fff;fill:#fff;margin-left:2px"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">呃 <span style="font-weight:500;color:var(--muted);font-size:15px">è</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">元音 · 嘴巴微张</div>
                </div>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
            </div>
          </div>

          <!-- 辅音区 -->
          <div class="library-section" data-category="辅音">
            <div class="section-accent">
              <h2 style="font-size:17px;font-weight:800;color:var(--text)">辅音</h2>
            </div>
            <div class="card" style="padding:16px 20px;margin-bottom:24px;text-align:center">
              <div style="font-size:14px;color:var(--muted)">暂无内容</div>
            </div>
          </div>

          <!-- 词语区 -->
          <div class="library-section" data-category="词语">
            <div class="section-accent">
              <h2 style="font-size:17px;font-weight:800;color:var(--text)">词语</h2>
            </div>
            <div class="card" style="padding:4px 20px;margin-bottom:24px">
              <div class="list-row" onclick="App.toast('请先完成「啊」的发音学习')" style="cursor:not-allowed;opacity:0.6">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">妈妈 <span style="font-weight:500;color:var(--muted);font-size:15px">mā ma</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">双音节词 · 未解锁</div>
                </div>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
              <div class="list-row" onclick="App.toast('请先完成「啊」的发音学习')" style="cursor:not-allowed;opacity:0.6">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">爸爸 <span style="font-weight:500;color:var(--muted);font-size:15px">bà ba</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">双音节词 · 未解锁</div>
                </div>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
              <div class="list-row" onclick="App.toast('请先完成「啊」的发音学习')" style="cursor:not-allowed;opacity:0.6">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <i data-lucide="lock" style="width:16px;height:16px;color:var(--muted)"></i>
                </div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:17px;font-weight:700;color:var(--text)">你好 <span style="font-weight:500;color:var(--muted);font-size:15px">nǐ hǎo</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px">问候语 · 未解锁</div>
                </div>
                <i data-lucide="chevron-right" style="width:18px;height:18px;color:var(--muted);flex-shrink:0"></i>
              </div>
            </div>
          </div>

          <!-- 句子区 -->
          <div class="library-section" data-category="句子">
            <div class="section-accent">
              <h2 style="font-size:17px;font-weight:800;color:var(--text)">句子</h2>
            </div>
            <div class="card" style="padding:16px 20px;margin-bottom:24px;text-align:center">
              <div style="font-size:14px;color:var(--muted)">暂无内容</div>
            </div>
          </div>

          <!-- 儿歌区 -->
          <div class="library-section" data-category="儿歌">
            <div class="section-accent">
              <h2 style="font-size:17px;font-weight:800;color:var(--text)">儿歌</h2>
            </div>
            <div class="card" style="padding:16px 20px;margin-bottom:24px;text-align:center">
              <div style="font-size:14px;color:var(--muted)">暂无内容</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    const filterPills = document.querySelectorAll('.filter-pill');
    const sections = document.querySelectorAll('.library-section');

    const filter = (category) => {
      filterPills.forEach(p => {
        p.classList.remove('active');
        p.classList.add('inactive');
      });
      const activePill = document.querySelector(`.filter-pill[data-filter="${category}"]`);
      if (activePill) {
        activePill.classList.add('active');
        activePill.classList.remove('inactive');
      }

      sections.forEach(section => {
        const sectionCategory = section.getAttribute('data-category');
        if (category === 'all' || sectionCategory === category) {
          section.style.display = '';
        } else {
          section.style.display = 'none';
        }
      });
    };

    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const category = pill.getAttribute('data-filter');
        filter(category);
      });
    });

    filter('all');
  },
});
