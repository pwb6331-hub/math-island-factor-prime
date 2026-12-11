/* 因倍密碼島：圖解館題庫資料模組（由 index.html 拆出，內容未改） */
const DIAGRAM_QUESTIONS_EXAM22 = [
      {
        id: 1,
        title: '【106 會考】下列選項中所表示的數，哪一個與 252 的最大公因數為 42？',
        source: '106 會考真題',
        options: [
          '(A) 2 × 3 × 5² × 7²',
          '(B) 2 × 3² × 5 × 7²',
          '(C) 2² × 3 × 5² × 7',
          '(D) 2² × 3² × 5 × 7'
        ],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 會考核心破題點：</div>
                <p>1. 已知兩數為 x 與 252，且 (x, 252) = 42。</p>
                <p>2. 第一時間將已知數字化為<strong>標準分解式</strong>：</p>
                <p>• 252 = 2² × 3² × 7</p>
                <p>• 42 = 2¹ × 3¹ × 7¹</p>
                <p>3. 求最大公因數法則：「找共同質因數，取<strong>最小次方</strong>」！</p>
              </div>
            `,
            speech: '各位同學好！我是你們的資深解說員小玟～今天帶大家來看 106 年會考這道超經典標準分解式題！題目問誰跟 252 的最大公因數是 42。第一步不用懷疑，先把 252 跟 42 拆成標準分解式！252 是 2 平方乘 3 平方乘 7，42 是 2 乘 3 乘 7。記住最大公因數是拿最小次方喔！'
          },
          {
            badge: '📊 步驟 2：質因數指數對照矩陣圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🔬 指數逆推矩陣：誰決定了最小次方？</div>
                <div style="text-align:left; background:#f8fafc; padding:12px 16px; border-radius:12px; border:2px solid #bae6fd; font-family:monospace; line-height:1.8;">
                  252 具有：<span style="background:#fef08a; padding:2px 6px; border-radius:4px;">2²</span> 、 <span style="background:#fed7aa; padding:2px 6px; border-radius:4px;">3²</span> 、 <span style="background:#bbf7d0; padding:2px 6px; border-radius:4px;">7¹</span><br>
                  公因數 42 需要：<span style="background:#fef08a; padding:2px 6px; border-radius:4px;">2¹</span> 、 <span style="background:#fed7aa; padding:2px 6px; border-radius:4px;">3¹</span> 、 <span style="background:#bbf7d0; padding:2px 6px; border-radius:4px;">7¹</span><br>
                  ──────────────────────────────────<br>
                  👉 <strong>質因數 2 的對決</strong>：252 有 2²，但結果只要 2¹ ➔ <strong>選項中的數其 2 的次方「必定是 1」！</strong>（排除 C、D）<br>
                  👉 <strong>質因數 3 的對決</strong>：252 有 3²，但結果只要 3¹ ➔ <strong>選項中的數其 3 的次方「必定是 1」！</strong>（排除 B）
                </div>
                <div style="margin-top:12px; font-weight:800; color:#16a34a;">
                  雙重篩選後，只有選項 (A) 同時滿足 2¹ 與 3¹！
                </div>
              </div>
            `,
            speech: '來看第二步的指數對照：252 的 2 是 2 次方，但最大公因數只要 1 次方，代表另一個數的 2 必須是 1 次方，比他小才會被選中！同理，252 的 3 是 2 次方，但結果只要 1 次方，所以另一個數的 3 也必須是 1 次方！光是這兩個條件，選項 B、C、D 通通被淘汰，只剩下 (A)！'
          },
          {
            badge: '🧮 步驟 3：算式步驟逐一驗算',
            html: `
              <div class="rule-box">
                <p><strong>驗算選項 (A)：</strong></p>
                <p>x = 2¹ × 3¹ × 5² × 7²</p>
                <p>(x, 252) = (2¹ × 3¹ × 5² × 7², 2² × 3² × 7¹)</p>
                <p>• 質因數 2：取 min(1, 2) = 1 ➔ 2¹</p>
                <p>• 質因數 3：取 min(1, 2) = 1 ➔ 3¹</p>
                <p>• 質因數 5：252 沒有，不取</p>
                <p>• 質因數 7：取 min(2, 1) = 1 ➔ 7¹</p>
                <p>相乘：2¹ × 3¹ × 7¹ = 42，完全符合！正解為 (A)。</p>
              </div>
            `,
            speech: '第三步代入驗算：選項 (A) 的 2 是一次方，3 是一次方，7 是二次方，跟 252 抓共同的最小次方，就是 2 的一次方乘 3 的一次方乘 7 的一次方，剛好等於 42！驗算百分之百正確！'
          },
          {
            badge: '💡 步驟 4：名師避坑與會考秘笈',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考逆推指數口訣：</div>
                <p>如果公因數的次方比已知數「小」，則另一個數<strong>「必須剛好等於該較小次方」</strong>！</p>
                <p>如果公因數的次方「等於」已知數，則另一個數的次方只要「大於或等於」該次方即可！</p>
              </div>
            `,
            speech: '名師避坑口訣請記好：結果比原本小，代表是另一個數拖累了次方，所以另一個數的次方一定要剛好等於那個較小的數！掌握這個思維，會考逆推指數題秒拿分！'
          }
        ]
      },
      {
        id: 2,
        title: '【108 會考】若正整數 a 和 420 的最大公因數為 35，則下列何者正確？',
        source: '108 會考真題',
        options: [
          '(A) 20 可能是 a 的因數，25 可能是 a 的因數',
          '(B) 20 可能是 a 的因數，25 不可能是 a 的因數',
          '(C) 20 不可能是 a 的因數，25 可能是 a 的因數',
          '(D) 20 不可能是 a 的因數，25 不可能是 a 的因數'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 抓住條件約束：</div>
                <p>1. 已知 (a, 420) = 35。</p>
                <p>2. 標準分解式：</p>
                <p>• 420 = 2² × 3 × 5 × 7</p>
                <p>• 35 = 5 × 7</p>
                <p>3. <strong>核心限制</strong>：a 與 420 共同的質因數「只有 5 與 7」！因此 a 的因數<strong>絕對不能有 2 或 3</strong>（否則最大公因數會多出 2 或 3）！</p>
              </div>
            `,
            speech: '這題是 108 年會考的邏輯推理名題！a 跟 420 的最大公因數是 35，也就是 5 乘 7。大家想想看，420 肚子裡面有 2 跟 3，如果 a 裡面也有 2 或 3，那最大公因數怎麼可能只有 35？所以 a 絕對嚴禁含有 2 跟 3！'
          },
          {
            badge: '📊 步驟 2：20 與 25 的質因數解剖圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🔬 因數成立可能性對決</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; text-align:left;">
                  <div style="background:#fee2e2; border:2px solid #ef4444; padding:12px; border-radius:10px;">
                    <div style="font-weight:800; color:#b91c1c;">檢驗 20 是否可能為因數？</div>
                    <div style="margin-top:6px; font-size:0.95rem; line-height:1.6;">
                      20 = 2² × 5<br>
                      若 20 是 a 的因數，則 a 必定含有 2²！<br>
                      但 420 也有 2²，這樣 (a, 420) 就會多出 2² = 4，最大公因數變成 35 × 4 = 140 ❌！<br>
                      👉 <strong>20 絕對不可能！</strong>
                    </div>
                  </div>
                  <div style="background:#dcfce7; border:2px solid #22c55e; padding:12px; border-radius:10px;">
                    <div style="font-weight:800; color:#15803d;">檢驗 25 是否可能為因數？</div>
                    <div style="margin-top:6px; font-size:0.95rem; line-height:1.6;">
                      25 = 5²<br>
                      若 25 是 a 的因數，a 可以有 5²。<br>
                      而 420 只有 5¹！<br>
                      取最小次方 min(2, 1) = 1，公因數依然是 5¹，完全符合 35 ✅！<br>
                      👉 <strong>25 完全有可能！</strong>
                    </div>
                  </div>
                </div>
              </div>
            `,
            speech: '看清楚這張對照表：20 是 2 的平方乘 5，含有質因數 2。如果 a 含有 20，那最大公因數就會把 2 抓進來，就不是 35 了，所以 20 絕對不可能！但 25 是 5 的平方，420 只有一個 5，取小次方還是只有一個 5，完全不影響公因數是 35，所以 25 是有可能的！'
          },
          {
            badge: '🧮 步驟 3：邏輯結論與選項判定',
            html: `
              <div class="rule-box">
                <p>綜合以上推論：</p>
                <p>• <strong>20 不可能是 a 的因數</strong></p>
                <p>• <strong>25 可能是 a 的因數</strong>（例如 a = 5² × 7 = 175，此時 (175, 420) = 35 成立！）</p>
                <p style="margin-top:10px; font-weight:800; color:#0369a1;">對照選項：正解為 (C)！</p>
              </div>
            `,
            speech: '第三步下結論：20 不可能是因數，25 可能是因數。比如我們取 a 等於 175，也就是 25 乘 7，跟 420 的最大公因數剛好就是 35！所以選項 (C) 完全正確！'
          },
          {
            badge: '💡 步驟 4：名師避坑與素養提醒',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考素養常客心法：</div>
                <p>遇到「某數與已知數之最大公因數」：</p>
                <p>1. 已知數裡面有、但公因數裡面沒有的質因數（如 2 與 3），<strong>未知數「一顆都不能碰」</strong>！</p>
                <p>2. 公因數裡面已有的質因數（如 5），未知數的次方<strong>「可以比公因數更大」</strong>，因為會被已知數較小的次方擋下來！</p>
              </div>
            `,
            speech: '名師心法：這題是考「誰被擋下來」！沒在公因數裡面的質因數，未知數碰都不能碰；而在公因數裡面的質因數，未知數就算有再多次方，也會被已知數擋下來！記住這個擋箭牌原理，解題超神速！'
          }
        ]
      },
      {
        id: 3,
        title: '【107 會考補考】若 a 為 315 和 588 的最小公倍數，則下列何者正確？',
        source: '107 會考補考',
        options: [
          '(A) a 為 315 的 21 倍',
          '(B) a 為 588 的 21 倍',
          '(C) a 為 315 的 28 倍',
          '(D) a 為 588 的 28 倍'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 題目已知條件：</div>
                <p>• 315 = 3² × 5 × 7</p>
                <p>• 588 = 2² × 3 × 7²</p>
                <p>• a = [315, 588]（最小公倍數）</p>
                <p>求 a 分別是 315 與 588 的幾倍？</p>
              </div>
            `,
            speech: '107 年會考補考這題考倍數關係！題目已經把 315 跟 588 的標準分解式給我們了，a 是他們的最小公倍數，問 a 分別是這兩個數字的幾倍。千萬不要真的把大數字乘開，直接用指數相除！'
          },
          {
            badge: '📊 步驟 2：求最小公倍數標準分解式',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#ea580c; margin-bottom:12px; font-size:1.1rem;">⚡ [315, 588] 全部質因數取最大次方</div>
                <div style="text-align:left; background:#fff7ed; padding:12px 16px; border-radius:12px; border:2px solid #fed7aa; font-family:monospace; line-height:1.8;">
                  315 = &nbsp; &nbsp; &nbsp; <span style="background:#fef08a; padding:2px 4px;">3²</span> × <span style="background:#bbf7d0; padding:2px 4px;">5¹</span> × 7¹<br>
                  588 = <span style="background:#fed7aa; padding:2px 4px;">2²</span> × 3¹ × &nbsp; &nbsp; &nbsp;<span style="background:#bae6fd; padding:2px 4px;">7²</span><br>
                  ─────────────────────────────<br>
                  <strong>a = [315, 588] = 2² × 3² × 5¹ × 7²</strong>
                </div>
              </div>
            `,
            speech: '第二步求最小公倍數：找全部質因數 2、3、5、7，挑最大次方！2 的最大次方是 2 平方，3 是 3 平方，5 是一次方，7 是 7 平方。所以 a 就等於 2 平方乘 3 平方乘 5 乘 7 平方！'
          },
          {
            badge: '🧮 步驟 3：倍數相除秒消計算',
            html: `
              <div class="rule-box">
                <p><strong>1. a 除以 315：</strong></p>
                <p>a ÷ 315 = (2² × 3² × 5 × 7²) ÷ (3² × 5 × 7) = 2² × 7 = 4 × 7 = <strong>28</strong>（倍）✅</p>
                <p><strong>2. a 除以 588：</strong></p>
                <p>a ÷ 588 = (2² × 3² × 5 × 7²) ÷ (2² × 3 × 7²) = 3 × 5 = <strong>15</strong>（倍）</p>
                <p style="margin-top:10px; font-weight:800; color:#ea580c;">對照選項：只有 (C) a 為 315 的 28 倍完全相符！</p>
              </div>
            `,
            speech: '第三步相除看倍數：a 除以 315，3 平方跟 5 消掉，7 平方消掉一個 7，剩下 2 平方乘 7，等於 4 乘 7 是 28 倍！所以 a 是 315 的 28 倍，答案選 (C) 秒殺！'
          },
          {
            badge: '💡 步驟 4：名師避坑：誰沒出現就乘誰！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚡ 5 秒速解心法：</div>
                <p>要算公倍數是某數的幾倍，只要看<strong>「該數比公倍數缺少了哪些質因數」</strong>！</p>
                <p>315 裡面缺少了 2² 與一個 7，所以倍數直接就是 2² × 7 = 28 倍！不用寫長算式，心算即出答案！</p>
              </div>
            `,
            speech: '名師心算神技：問 a 是 315 的幾倍，你就看 315 身上缺了什麼！315 沒有 2 的平方，而且 7 比公倍數少了一個，直接把缺的 4 乘 7 乘起來就是 28 倍！5 秒鐘解決！'
          }
        ]
      },
      {
        id: 4,
        title: '【110 會考】若 a×b = 2⁵ × 3² × 5，則下列何者「不可能」為 a、b 的最大公因數？',
        source: '110 會考真題',
        options: [
          '(A) 1',
          '(B) 6',
          '(C) 8',
          '(D) 12'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 乘積定理與公因數平方關係：</div>
                <p>1. 任意兩數公式：a × b = (a, b) × [a, b]。</p>
                <p>2. 因為最小公倍數 [a, b] 一定是最大公因數 (a, b) 的倍數，設 [a, b] = k × (a, b)。</p>
                <p>3. 則 a × b = k × (a, b)²！</p>
                <p>4. <strong>鐵律：a × b 必須能被 (a, b)² 整除！即 (a, b) 任何質因數的次方乘 2，不能超過 a × b 的次方！</strong></p>
              </div>
            `,
            speech: '110 年會考這題超級精彩！很多同學看到 a 乘 b 等於 2 的五次方乘 3 平方乘 5 就慌了。記住這個公式定理：兩數乘積等於最大公因數乘最小公倍數，而最小公倍數又是最大公因數的倍數，所以 a 乘 b 一定要能被「最大公因數的平方」整除！'
          },
          {
            badge: '📊 步驟 2：四選項平方整除對照圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">⚖️ 各選項平方 vs a×b 質因數容量檢驗</div>
                <div style="text-align:left; font-size:0.95rem; line-height:1.7;">
                  已知 a × b = 2⁵ × 3² × 5<br><br>
                  • (A) (a, b) = 1 ➔ 1² = 1，整除 ✅<br>
                  • (B) (a, b) = 6 = 2 × 3 ➔ 6² = 2² × 3²，質因數 2² ≤ 2⁵ 且 3² ≤ 3²，整除 ✅<br>
                  • (C) (a, b) = 8 = 2³ ➔ 8² = (2³)² = <strong>2⁶</strong>！<br>
                  &nbsp; &nbsp;但 a × b 裡面的 2 <strong>只有 5 次方（2⁵ < 2⁶）</strong>，根本不夠除 ❌！<br>
                  • (D) (a, b) = 12 = 2² × 3 ➔ 12² = 2⁴ × 3²，整除 ✅
                </div>
              </div>
            `,
            speech: '看各選項的平方：(B) 6 的平方是 2 平方乘 3 平方，次數都在範圍內；(D) 12 的平方是 2 的四次方乘 3 平方，也在 5 次方跟 2 次方以內；可是看 (C)！8 是 2 的三次方，平方之後變成 2 的六次方！可是 a 乘 b 裡面只有 5 個 2，怎麼可能除得盡？所以 8 絕對不可能！'
          },
          {
            badge: '🧮 步驟 3：算式步驟結論',
            html: `
              <div class="rule-box">
                <p>若 (a, b) = 8，則 a 至少有 2³，b 也至少有 2³。</p>
                <p>兩數相乘 a × b 至少要有 2³ × 2³ = 2⁶！</p>
                <p>但題目已知 a × b 只有 2⁵，矛盾！故 (a, b) 不可能為 8，選 (C)！</p>
              </div>
            `,
            speech: '第三步算式再講白一點：如果最大公因數是 8，代表 a 至少有三個 2，b 也至少有三個 2，那他們乘起來至少要有六個 2 呀！題目明明只有五個 2，所以 8 根本不可能，選 (C)！'
          },
          {
            badge: '💡 步驟 4：名師避坑大歸納',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考秒殺陷阱：</div>
                <p>看到題目問「何者不可能為兩數的最大公因數」：</p>
                <p>直接把選項<strong>「質因數分解後次方乘以 2」</strong>，只要有任何質因數次方超過題目的總次方，該選項就是正解！</p>
              </div>
            `,
            speech: '避坑秒殺訣竅：直接把選項平方，看看次方有沒有爆掉！8 的平方需要六個 2，題目的 2 爆掉了，立刻抓出兇手選 (C)！'
          }
        ]
      },
      {
        id: 5,
        title: '【105 會考】已知 (a, b)=12，(a, c)=18，且 50 < a < 100，則下列何者正確？',
        source: '105 會考真題',
        options: [
          '(A) 8 是 a 的因數，8 是 b 的因數',
          '(B) 8 是 a 的因數，8 不是 b 的因數',
          '(C) 8 不是 a 的因數，8 是 c 的因數',
          '(D) 8 不是 a 的因數，8 不是 c 的因數'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 連續公因數突破口：</div>
                <p>1. (a, b) = 12 ➔ a 是 12 的倍數。</p>
                <p>2. (a, c) = 18 ➔ a 是 18 的倍數。</p>
                <p>3. 因此 a 必定是 12 與 18 的「公倍數」！</p>
                <p>4. 題目限制 50 < a < 100！</p>
              </div>
            `,
            speech: '105 年會考這題是邏輯鏈條題！a 跟 b 的最大公因數是 12，代表 a 是 12 的倍數；a 跟 c 的最大公因數是 18，代表 a 也是 18 的倍數。所以 a 就是 12 跟 18 的公倍數，而且介在 50 到 100 之間！'
          },
          {
            badge: '📊 步驟 2：求出 a 的精確數值',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🔢 鎖定 a 的唯一數值</div>
                <div style="text-align:left; background:#f8fafc; padding:12px; border-radius:10px; line-height:1.7;">
                  • [12, 18] = 36<br>
                  • 36 的倍數有：36, <strong>72</strong>, 108 ...<br>
                  • 落在 50 與 100 之間的只有：<strong>a = 72</strong>！<br>
                  ──────────────────────────────────<br>
                  檢驗 8 是否為 a 的因數：72 ÷ 8 = 9（整除！）<br>
                  👉 <strong>8 是 a 的因數！</strong>（排除選項 C、D）
                </div>
              </div>
            `,
            speech: '第二步把 a 抓出來：12 跟 18 的最小公倍數是 36。在 50 到 100 之間的公倍數只有 36 乘 2 等於 72！所以 a 就是 72！72 除以 8 等於 9 整除，所以 8 確實是 a 的因數！選項 C 跟 D 馬上淘汰！'
          },
          {
            badge: '🧮 步驟 3：深入檢驗 8 是否能為 b 的因數？',
            html: `
              <div class="rule-box">
                <p>已知 a = 72 且 (72, b) = 12。</p>
                <p>若 8 是 b 的因數，則 b 是 8 的倍數（b 含有質因數 2³）。</p>
                <p>又 a = 72 = 2³ × 3²，本身也含有 2³！</p>
                <p>若兩者都含有 2³，則 (72, b) 的公因數至少會有 2³ × 3 = 24，這與題目已知的 (72, b) = 12（只有 2²）<strong>產生嚴重矛盾！</strong></p>
                <p>因此，<strong>8 絕對不能是 b 的因數！</strong> 故選 (B)！</p>
              </div>
            `,
            speech: '最關鍵的第三步：那 8 會不會是 b 的因數呢？看好了，72 裡面有 2 的三次方也就是 8，如果 b 裡面也有 8，那他們的最大公因數就會有 8，甚至變成 24，但題目說最大公因數只有 12，只有兩個 2 呀！所以 b 絕對不能含有 8！因此選 (B) 正確！'
          },
          {
            badge: '💡 步驟 4：名師避坑反證法',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考高鑑別度防線：</div>
                <p>若公因數只有 12 = 2² × 3，代表兩數共同的質因數 2 只能取到 2 次方。</p>
                <p>既然已知 a = 72 已經擁有 3 次方（2³），那麼 b 的 2 次方就<strong>「嚴格被鎖死在 2 次方」</strong>，絕對不可能達到 3 次方（即 8）！</p>
              </div>
            `,
            speech: '這題是會考鑑別 A++ 的頂級題目！公因數的 2 只有兩次方，而 72 已經有三次方了，代表一定是 b 只有兩次方拖累了大家！所以 b 絕對不可能有 8，這就是邏輯的鎖死效應！'
          }
        ]
      },
      {
        id: 6,
        title: '【100 基測】介於 210~240 且為 2、3 公倍數，除以 5 餘 3，求除以 7 之餘數',
        source: '100 基測真題',
        options: [
          '(A) 0',
          '(B) 1',
          '(C) 3',
          '(D) 4'
        ],
        ans: 3,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 條件交集篩選：</div>
                <p>1. 數值範圍：210 < x < 240。</p>
                <p>2. 為 2、3 的公倍數 ➔ 為 [2, 3] = 6 的倍數！</p>
                <p>3. 除以 5 餘 3 ➔ <strong>個位數字只能是 3 或 8</strong>！</p>
              </div>
            `,
            speech: '100 年基測這題是數字偵探題！一個正整數介在 210 跟 240 之間，它是 2 跟 3 的公倍數，也就是 6 的倍數；而且除以 5 餘 3。問這個數字除以 7 餘數是多少？'
          },
          {
            badge: '📊 步驟 2：列出 6 的倍數並檢驗尾數',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🔍 範圍內 6 的倍數篩選清單</div>
                <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; font-size:1.05rem;">
                  <span style="background:#f1f5f9; padding:6px 12px; border-radius:8px;">210</span>
                  <span style="background:#f1f5f9; padding:6px 12px; border-radius:8px;">216</span>
                  <span style="background:#f1f5f9; padding:6px 12px; border-radius:8px;">222</span>
                  <span style="background:#dcfce7; border:2px solid #22c55e; color:#15803d; font-weight:900; padding:6px 14px; border-radius:8px; transform:scale(1.1);">⭐ 228</span>
                  <span style="background:#f1f5f9; padding:6px 12px; border-radius:8px;">234</span>
                  <span style="background:#f1f5f9; padding:6px 12px; border-radius:8px;">240</span>
                </div>
                <div style="margin-top:14px; font-weight:700; color:#ea580c;">
                  因為它是偶數（2的倍數），尾數不可能為 3，所以尾數必定為 8 ➔ <strong>唯一命中 228！</strong>
                </div>
              </div>
            `,
            speech: '來看第二步：210 到 240 之間 6 的倍數有 210、216、222、228、234、240。因為除以 5 餘 3，尾數只能是 3 或 8，但它又是 2 的倍數必須是偶數，所以尾數只能是 8！對照清單，唯一的可能就是 228！'
          },
          {
            badge: '🧮 步驟 3：直式除法求除以 7 餘數',
            html: `
              <div class="rule-box">
                <p>計算 228 ÷ 7：</p>
                <p style="font-family:monospace; font-size:1.2rem; margin:10px 0; padding-left:20px;">
                  228 ÷ 7 = 32 ... <strong>4</strong>
                </p>
                <p>驗算：7 × 32 + 4 = 224 + 4 = 228 正確！</p>
                <p style="font-weight:800; color:#15803d; margin-top:8px;">餘數為 4，對照選項選 (D)！</p>
              </div>
            `,
            speech: '第三步直接除以 7：228 除以 7，商是 32，餘數是 4！驗算 7 乘 32 等於 224，加上 4 剛好 228，所以答案選 (D)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：餘數特性秒判尾數',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚡ 餘數速判密碼：</div>
                <p>• 除以 2 的餘數看「奇偶性」</p>
                <p>• 除以 5 餘 3 ➔ 個位數必為 <strong>3 或 8</strong>（0+3=3 或 5+3=8）</p>
                <p>結合兩者：偶數 + 尾數為 3 或 8 ➔ <strong>個位數直接鎖定為 8</strong>！省去把每個數字除以 5 的時間！</p>
              </div>
            `,
            speech: '名師速判訣竅：除以 5 餘 3，個位數一定是 3 或 8；既然是偶數就一定是 8！看到尾數是 8 的 228 直接抓出來除以 7，乾淨俐落！'
          }
        ]
      },
      {
        id: 7,
        title: '【109 會考補考】春日麵包店三款麵包收入相等，此金額可能在下列哪一個範圍？',
        source: '109 會考補考',
        options: [
          '(A) 1 ~ 250 元',
          '(B) 251 ~ 500 元',
          '(C) 501 ~ 750 元',
          '(D) 751 ~ 1000 元'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 應用題數學建模：</div>
                <p>1. 紅豆麵包單價 15 元、奶油麵包 25 元、巧克力麵包 35 元。</p>
                <p>2. 各種麵包賣出的「收入金額均相等」。</p>
                <p>3. <strong>核心關係</strong>：此收入金額必定能被 15、25、35 分別整除，因此<strong>此金額必定是 15、25、35 的「公倍數」</strong>！</p>
              </div>
            `,
            speech: '109 年會考補考這道生活素養題很接地氣！麵包店三種麵包單價分別是 15、25、35 元，當天的收入金額全部一樣多。既然收入一樣多，這個金額一定可以被 15、25、35 整除，所以它就是這三個數字的公倍數！'
          },
          {
            badge: '📊 步驟 2：短除法求最小公倍數 [15, 25, 35]',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#ea580c; margin-bottom:12px; font-size:1.1rem;">🪜 三數短除法求最小金額</div>
                <div style="font-family:monospace; font-size:1.15rem; line-height:1.6; background:#ffffff; padding:10px; border-radius:8px; border:2px solid #fdba74; display:inline-block;">
                  <span style="color:#ea580c; font-weight:800;">5</span> | 15 &nbsp; 25 &nbsp; 35<br>
                  &nbsp; ───────────<br>
                  &nbsp; &nbsp; <span style="color:#2563eb; font-weight:800;">3 &nbsp; &nbsp;5 &nbsp; &nbsp;7</span> &nbsp;👉 3, 5, 7 兩兩互質，直接完成！
                </div>
                <div style="margin-top:12px; font-weight:800; color:#ea580c;">
                  [15, 25, 35] = 5 × 3 × 5 × 7 = 3 × 5² × 7 = <strong>525（元）</strong>！
                </div>
              </div>
            `,
            speech: '第二步求最小公倍數：15、25、35 同時除以 5，底下剩下 3、5、7，三個都是質數兩兩互質，太棒了！直接 L 型連乘：5 乘 3 乘 5 乘 7，算出來就是 525 元！'
          },
          {
            badge: '🧮 步驟 3：範圍比對與選項鎖定',
            html: `
              <div class="rule-box">
                <p>公倍數數列為：525, 1050, 1575 ...</p>
                <p>觀察四個選項的區間：</p>
                <ul>
                  <li>(A) 1 ~ 250 元 ❌</li>
                  <li>(B) 251 ~ 500 元 ❌</li>
                  <li>(C) <strong>501 ~ 750 元（525 元正好座落在這個區間！）</strong> ✅</li>
                  <li>(D) 751 ~ 1000 元 ❌</li>
                </ul>
                <p style="margin-top:8px; font-weight:800; color:#15803d;">故選 (C)！</p>
              </div>
            `,
            speech: '第三步對照區間：最小公倍數是 525 元，下一個是 1050 元。四個選項裡面，只有 (C) 選項的 501 到 750 元包含了 525 元，所以答案毫不猶豫選 (C)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：倍數區間陷阱',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考情境題考法警示：</div>
                <p>會考現在非常喜歡出「區間估計題」，不直接問你數字是多少，而是給範圍！</p>
                <p>算出最小公倍數 525 後，如果選項沒有 525，記得檢驗「2 倍（1050）」或「3 倍」是否落在其他範圍，千萬別以為自己算錯了！</p>
              </div>
            `,
            speech: '名師提醒：現在會考超愛出這種範圍選項，算出 525 之後對照區間就好。如果以後題目出到一千多元，記得乘以 2 倍、3 倍去檢查，思路靈活才能拿 A++！'
          }
        ]
      },
      {
        id: 8,
        title: '【會考素養題】1~50 號箱投球規則：第 2 位與第 3 位同學都有投球的箱子共有幾個？',
        source: '會考模擬素養題 (第 119 頁)',
        options: [
          '(A) 5 個',
          '(B) 6 個',
          '(C) 7 個',
          '(D) 8 個'
        ],
        ans: 3,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 投球規則解構：</div>
                <p>• 共有 1 到 50 號箱子。</p>
                <p>• 第 k 位同學在「k 的倍數」箱子各投 1 球。</p>
                <p>• 第 2 位同學投「2 的倍數」箱（2, 4, 6...50）。</p>
                <p>• 第 3 位同學投「3 的倍數」箱（3, 6, 9...48）。</p>
                <p>• <strong>兩位都有投球的箱子 ➔ 同時為 2 和 3 的倍數 ➔ [2, 3] = 6 的倍數！</strong></p>
              </div>
            `,
            speech: '來看講義 119 頁這道超火紅的會考素養題！50 個箱子，第 2 個人投 2 的倍數箱，第 3 個人投 3 的倍數箱。兩個人都有投球的箱子，當然就是 2 跟 3 的公倍數，也就是 6 的倍數箱囉！'
          },
          {
            badge: '📊 步驟 2：倍數計數直式演算',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">📦 1 到 50 號箱中 6 的倍數清點</div>
                <div style="font-family:monospace; font-size:1.25rem; font-weight:800; color:#0284c7; margin:10px 0;">
                  50 ÷ 6 = 8 ... 2
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin-top:10px;">
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">6號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">12號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">18號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">24號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">30號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">36號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">42號</span>
                  <span style="background:#e0f2fe; padding:4px 8px; border-radius:6px; font-weight:700;">48號</span>
                </div>
                <div style="margin-top:12px; font-weight:800; color:#15803d;">
                  商為 8，表示整整有 8 個箱子！
                </div>
              </div>
            `,
            speech: '第二步計算數量：總共有 50 個箱子，拿 50 除以 6 等於 8 餘 2。商數是 8，代表從 6 號、12 號一路到 48 號，整整齊齊剛好有 8 個箱子！'
          },
          {
            badge: '🧮 步驟 3：算式步驟結論',
            html: `
              <div class="rule-box">
                <p>公倍數 [2, 3] = 6</p>
                <p>數量計算：50 ÷ 6 = 8 ... 2</p>
                <p>因此共有 8 個箱子兩位同學均有投球，選 (D)！</p>
              </div>
            `,
            speech: '第三步核對選項：50 除以 6 商數等於 8，代表有 8 個箱子，答案選 (D)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：是看商不是看餘數！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 粗心警報：</div>
                <p>求「1 到 N 中某數的倍數個數」時，直接以 N ÷ 該數，<strong>答案就是「商數」！</strong></p>
                <p>餘數 2 代表最後的 49、50 號箱不滿足條件，千萬不要被餘數干擾喔！</p>
              </div>
            `,
            speech: '名師提醒：算個數的時候永遠看商數！餘數代表剩下的最後兩個箱子不符合條件，把商數 8 填上去就對了！'
          }
        ]
      },
      {
        id: 9,
        title: '【會考素養題】1~50 號箱投球規則：最後箱內裝有「奇數顆球」的箱子共有幾個？',
        source: '會考模擬素養題 (第 119 頁)',
        options: [
          '(A) 5 個',
          '(B) 7 個',
          '(C) 8 個',
          '(D) 10 個'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 神奇的因數個數轉換：</div>
                <p>1. 第 k 位同學在 k 的倍數箱投球 ➔ 反過來說，<strong>編號 x 號箱內會被投球，若且唯若 k 是 x 的因數！</strong></p>
                <p>2. 因此，<strong>編號 x 號箱內的「總球數」，恰好等於 x 的「正因數個數」！</strong></p>
                <p>3. 題目問「球數為奇數顆」 ➔ <strong>求 1 到 50 之中「正因數個數為奇數個」的數字！</strong></p>
              </div>
            `,
            speech: '這題是全份講義最精妙的神仙題目！大家想一想，幾號同學會在 x 號箱投球？只要他的號碼能整除 x 就會投球，所以 x 號箱最後有幾顆球，根本就是 x 有幾個因數！題目問球數是奇數顆，就是問誰的因數個數是奇數個！'
          },
          {
            badge: '📊 步驟 2：因數成對 vs 完全平方數圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🎭 為什麼只有「完全平方數」因數是奇數個？</div>
                <div style="text-align:left; font-size:0.95rem; line-height:1.7;">
                  • 一般數字的因數必定<strong>成雙成對</strong>出現：<br>
                  &nbsp; 如 12 的因數：(1, 12)、(2, 6)、(3, 4) ➔ 3 對共 6 個（偶數個！）。<br><br>
                  • <strong>完全平方數</strong>因為有自身相乘 m × m = x：<br>
                  &nbsp; 如 36 的因數：(1, 36)、(2, 18)、(3, 12)、(4, 9)、(6, 6) ➔ 6 重複只算一次，總共 9 個（奇數個！）。<br>
                  👉 <strong>結論：只有「完全平方數」因數個數才是奇數個！</strong>
                </div>
              </div>
            `,
            speech: '第二步破解因數秘密：一般數字因數都是成雙成對的，比如 1 乘 12、2 乘 6，所以因數個數一定是偶數個！唯一例外的就是「完全平方數」，像 36 等於 6 乘 6，中間那個 6 重複了只算一次，所以只有完全平方數的因數個數才會是奇數個！'
          },
          {
            badge: '🧮 步驟 3：清點 1 到 50 的完全平方數',
            html: `
              <div class="rule-box">
                <p>列出 1 到 50 之間所有的完全平方數：</p>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin:10px 0; font-weight:800; font-size:1.1rem;">
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">1² = 1</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">2² = 4</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">3² = 9</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">4² = 16</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">5² = 25</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">6² = 36</span>
                  <span style="background:#dcfce7; padding:4px 10px; border-radius:6px; color:#15803d;">7² = 49</span>
                </div>
                <p>下一個 8² = 64 > 50 超出範圍。</p>
                <p style="font-weight:800; color:#15803d; margin-top:8px;">總共恰好有 7 個箱子！故選 (B)！</p>
              </div>
            `,
            speech: '第三步數格子：1 到 50 之間的完全平方數有哪些？1 的平方是 1、2 平方是 4、3 平方是 9，一直到 7 的平方是 49！8 平方是 64 超出 50 了。所以剛好就是從 1 到 7 平方，總共有 7 個箱子！選 (B) 正解！'
          },
          {
            badge: '💡 步驟 4：名師避坑：百大名校段考王牌！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 必背數學定理：</div>
                <p>「正整數的因數個數為奇數」 ⟺ 「該數必為完全平方數」！</p>
                <p>這條定理在國中會考、資優試題、高中數學都會不斷出現，看懂它的本質，直接把複雜的投球題目秒化為「數完全平方數」！</p>
              </div>
            `,
            speech: '名師私房秘笈：只要看到「因數個數是奇數」，腦中立刻反射「完全平方數」！這題如果一個箱子一個箱子去算球數，算到交卷都算不完；掌握完全平方數，十秒鐘寫出 7 個搞定收工！'
          }
        ]
      },
      {
        id: 10,
        title: '【會考非選素養題】水利署三區限水措施，9 月份甲、乙、丙三區「同時停水」有哪幾天？',
        source: '會考非選評量題 (第 119 頁)',
        options: [
          '(A) 只有 9/1 一天',
          '(B) 9/1、9/29 兩天',
          '(C) 9/1、9/9、9/29 三天',
          '(D) 9/1、9/15、9/29 三天'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 停水規則完整翻譯：</div>
                <p>9 月 1 日起同時開始限水，9 月共有 30 天：</p>
                <p>• <strong>甲區「停 2 供 5」</strong>：週期 7 天，每次連停 2 天。</p>
                <p>• <strong>乙區「停 1 供 3」</strong>：週期 4 天，每次停 1 天。</p>
                <p>• <strong>丙區「停 1 供 1」</strong>：週期 2 天，每次停 1 天（即 9 月所有奇數日停水）。</p>
              </div>
            `,
            speech: '最後壓軸題是 119 頁水利署限水非選大題！甲區停 2 天供 5 天、乙區停 1 天供 3 天、丙區停 1 天供 1 天，都是從 9 月 1 號開始。問 9 月份三區同時停水到底有哪幾天？'
          },
          {
            badge: '📊 步驟 2：三區 9 月停水日曆完整展開圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">📅 9 月 30 天三區停水交集對照表</div>
                <div style="text-align:left; font-size:0.9rem; line-height:1.8;">
                  • <strong>甲區停水日</strong>（週期7）：<span style="background:#fef08a; font-weight:800;">9/1</span>、9/2、9/8、<span style="background:#fef08a; font-weight:800;">9/9</span>、9/15、9/16、9/22、9/23、<span style="background:#fef08a; font-weight:800;">9/29</span>、9/30<br>
                  • <strong>乙區停水日</strong>（週期4）：<span style="background:#fef08a; font-weight:800;">9/1</span>、9/5、<span style="background:#fef08a; font-weight:800;">9/9</span>、9/13、9/17、9/21、9/25、<span style="background:#fef08a; font-weight:800;">9/29</span><br>
                  • <strong>丙區停水日</strong>（週期2）：<span style="background:#fef08a; font-weight:800;">9/1</span>、9/3、9/5、9/7、<span style="background:#fef08a; font-weight:800;">9/9</span> ... 9/27、<span style="background:#fef08a; font-weight:800;">9/29</span>（所有奇數日）<br>
                  ──────────────────────────────────<br>
                  👉 <strong>三區同時重疊的交集日期為：9/1、9/9、9/29 共三天！</strong>
                </div>
              </div>
            `,
            speech: '看清楚這張日曆對照：甲區是停 2 天供 5 天，所以停 1 號、2 號，再來是 8 號、9 號，一路到 29、30 號；乙區每 4 天停一次，停 1、5、9、13、17、21、25、29 號；丙區則是所有奇數日都停。三個一對照，三邊同時都有停水的日子，剛好是 9 月 1 號、9 月 9 號、跟 9 月 29 號，總共三天！'
          },
          {
            badge: '🧮 步驟 3：算式步驟結論',
            html: `
              <div class="rule-box">
                <p>三區同時停水日必須同時出現在三者的停水清單中：</p>
                <p style="font-size:1.15rem; font-weight:800; color:#0369a1; margin:8px 0;">
                  交集集合 = { 9/1, 9/9, 9/29 }
                </p>
                <p>對照選項：(C) 9/1、9/9、9/29 三天完全命中！</p>
              </div>
            `,
            speech: '第三步核對選項：三區同時停水日就是 9 月 1 號、9 月 9 號、9 月 29 號三天，正解選 (C)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：為什麼直接求 [7,4,2]=28 會漏算？',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 非選題最高扣分陷阱（評分指引明訂）：</div>
                <p>許多同學自作聰明直接算週期 [7, 4, 2] = 28 天，因此只寫 9/1 與 9/1 + 28 = 9/29，<strong>直接漏掉 9/9！在會考評分指引中只能拿到 2 分（被扣 1 分）！</strong></p>
                <p><strong>原因</strong>：甲區每次是「連續停 2 天」！9/9 雖然是甲區週期的第 2 天停水，但恰好迎合了乙區與丙區的停水日！所以生活週期問題務必具體展開列出！</p>
              </div>
            `,
            speech: '最後的名師終極避坑！會考評分指引特別寫出來：如果你只用最小公倍數 28 去加，只會算出 9 月 1 號跟 29 號，漏掉 9 月 9 號會被扣分！因為甲區是連續停兩天，9 號剛好撞上乙丙的停水日！生活素養題千萬不要死套公式，老老實實列出來才是滿分保證！'
          }
        ]
      }
    ];

    const DIAGRAM_QUESTIONS_GCD = [
      {
        id: 1,
        title: '找出 18 與 30 的所有公因數與最大公因數 (18, 30)',
        source: '2-2 主題 1 重點例題',
        options: [
          '(A) 公因數只有 1、2、3，最大公因數是 3',
          '(B) 公因數有 1、2、3、6，最大公因數是 6',
          '(C) 公因數有 1、2、3、5、6，最大公因數是 6',
          '(D) 公因數有無限多個，最大公因數為 90'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 公因數核心定義：</div>
                <p>1. <strong>公因數</strong>：對於兩個或兩個以上的正整數，它們「共同的因數」就稱為公因數（未特別指明時，因數皆指正因數）。</p>
                <p>2. <strong>最大公因數</strong>：所有公因數中數值「最大」的數，以小括號 <strong>(a, b)</strong> 表示！</p>
                <p>3. <strong>最小公因數必定為 1</strong>，在數學上無太大討論意義，因此考試一律探討「最大公因數」！</p>
              </div>
            `,
            speech: '嗨大家！我是你們的資深解說員～今天帶大家來看 18 與 30 的公因數。題目要找共同的因數，記住公因數是有限個，而且最小公因數永遠是 1 沒有討論價值，所以我們最在意的就是找出那顆最大的公因數！'
          },
          {
            badge: '📊 步驟 2：彩虹因數集合對照圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🌈 18 與 30 正因數彩虹對照與交集圈選</div>
                <div style="margin-bottom:14px; text-align:left; background:#f8fafc; padding:12px 16px; border-radius:12px; border:1px solid #e2e8f0;">
                  <div style="font-weight:700; color:#1e293b; margin-bottom:6px;">🔹 18 的正因數（共 6 個）：</div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 1</span>
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 2</span>
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 3</span>
                    <span style="background:#dcfce7; color:#15803d; padding:4px 12px; border-radius:8px; font-weight:800; border:2px solid #22c55e;">👑 6</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">9</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">18</span>
                  </div>
                </div>
                <div style="text-align:left; background:#f8fafc; padding:12px 16px; border-radius:12px; border:1px solid #e2e8f0;">
                  <div style="font-weight:700; color:#1e293b; margin-bottom:6px;">🔹 30 的正因數（共 8 個）：</div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 1</span>
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 2</span>
                    <span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:8px; font-weight:800;">⭐ 3</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">5</span>
                    <span style="background:#dcfce7; color:#15803d; padding:4px 12px; border-radius:8px; font-weight:800; border:2px solid #22c55e;">👑 6</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">10</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">15</span>
                    <span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px;">30</span>
                  </div>
                </div>
                <div style="margin-top:14px; font-weight:800; color:#16a34a; font-size:1.05rem; background:#ecfdf5; padding:10px; border-radius:10px;">
                  👉 共同交集（公因數）為：{ 1, 2, 3, 6 }；其中最大者為 6，記為 (18, 30) = 6！
                </div>
              </div>
            `,
            speech: '第二步視覺圖解：我們把 18 的所有因數排開，再把 30 的所有因數排開，兩邊同時出現的數字有 1、2、3、6！其中數值最大的就是 6，這就是最大公因數囉！'
          },
          {
            badge: '🧮 步驟 3：算式推導與選項逐一檢驗',
            html: `
              <div class="rule-box">
                <p><strong>檢視選項：</strong></p>
                <ul>
                  <li>(A) 漏掉 6，最大公因數不是 3 ❌</li>
                  <li>(B) <strong>公因數為 1、2、3、6，最大公因數為 6</strong> ✅ 正確！</li>
                  <li>(C) 5 不是 18 的因數，故 5 不是公因數 ❌</li>
                  <li>(D) 因數個數是有限的，倍數才有無限多個 ❌</li>
                </ul>
                <p style="margin-top:10px; font-weight:800; color:#0369a1;">結論：正解為 (B)！</p>
              </div>
            `,
            speech: '第三步算式檢驗：四個選項一對照，(A) 選項漏掉了 6；(C) 選項的 5 不是 18 的因數；(D) 選項把公倍數跟公因數搞混了。只有 (B) 選項完全符合，選 (B)！'
          },
          {
            badge: '💡 步驟 4：名師避坑與會考重要概念',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考必背黃金鐵則：</div>
                <p>1. <strong>重要概念：所有的公因數皆為最大公因數的因數！</strong></p>
                <p>例如：(18, 30) = 6，而 6 的正因數恰為 1、2、3、6，這四個數就全數是 18 與 30 的公因數！</p>
                <p>2. <strong>解題超能力</strong>：未來遇到「求某兩數的所有公因數」，只要先求出它們的「最大公因數」，再把最大公因數的因數列出來即可，不必列出兩大串！</p>
              </div>
            `,
            speech: '名師避坑秘笈：請同學一定要把這句話背起來——「所有的公因數，都是最大公因數的因數」！算出最大公因數是 6 之後，6 的因數 1、2、3、6 就是全部的公因數，考試省下超多時間！'
          }
        ]
      },
      {
        id: 2,
        title: '關於「互質」的定義與性質，下列何者敘述完全正確？',
        source: '2-2 主題 1 互質概念與關鍵辨析',
        options: [
          '(A) 兩個數互質，則這兩個數一定都是質數',
          '(B) 4 與 9 都是合數，所以 (4, 9) ≠ 1',
          '(C) 兩個相異質數必互質，但互質的兩數不一定都是質數',
          '(D) 三個整數如果互質，則任兩個整數也必定互質'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 互質的嚴格數學定義：</div>
                <p>1. <strong>互質</strong>：對於兩個以上的整數，如果它們的<strong>最大公因數為 1</strong>，我們就稱這些整數「互質」！符號表示為 <strong>(a, b) = 1</strong>。</p>
                <p>2. 例：兩數互質 (1, 6) = 1、(6, 7) = 1；三數互質 (3, 4, 5) = 1、(4, 6, 31) = 1。</p>
                <p>3. <strong>特別注意</strong>：「互質」是一種「最大公因數為 1」的關係，不是指數字本身的種類！</p>
              </div>
            `,
            speech: '很多同學常把「互質」跟「質數」搞混！互質是指兩個數字的最大公因數等於 1，這是一種關係，跟數字本身是不是質數沒有直接關係喔！'
          },
          {
            badge: '📊 步驟 2：經典反例 (4, 9) = 1 動態解剖',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🥊 擊破迷思：合數與合數也能互質！</div>
                <div style="display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:16px;">
                  <div style="background:#fff1f2; border:2px solid #f43f5e; padding:12px 18px; border-radius:12px; text-align:center;">
                    <div style="font-weight:800; font-size:1.2rem; color:#e11d48;">數字 4</div>
                    <div style="font-size:0.85rem; color:#be123c; font-weight:700;">（4 = 2²，是合數！）</div>
                    <div style="margin-top:6px; font-weight:700;">因數：1, 2, 4</div>
                  </div>
                  <div style="font-size:2rem; font-weight:900; color:#0284c7;">∩</div>
                  <div style="background:#eff6ff; border:2px solid #3b82f6; padding:12px 18px; border-radius:12px; text-align:center;">
                    <div style="font-weight:800; font-size:1.2rem; color:#1d4ed8;">數字 9</div>
                    <div style="font-size:0.85rem; color:#1e40af; font-weight:700;">（9 = 3²，是合數！）</div>
                    <div style="margin-top:6px; font-weight:700;">因數：1, 3, 9</div>
                  </div>
                  <div style="font-size:2rem; font-weight:900; color:#16a34a;">=</div>
                  <div style="background:#ecfdf5; border:2px solid #10b981; padding:12px 18px; border-radius:12px; text-align:center;">
                    <div style="font-weight:800; font-size:1.2rem; color:#059669;">公因數只有 { 1 }</div>
                    <div style="font-size:0.85rem; color:#047857; font-weight:700;">最大公因數 (4, 9) = 1</div>
                    <div style="margin-top:6px; font-weight:800; color:#15803d;">🎉 彼此互質！</div>
                  </div>
                </div>
              </div>
            `,
            speech: '來看這個全台灣國一生最常錯的經典反例：4 是合數，9 也是合數，但 4 的因數只有 1、2、4，9 的因數只有 1、3、9，他們共同的因數只有 1，所以 (4, 9) = 1，兩個合數照樣互質！'
          },
          {
            badge: '🧮 步驟 3：邏輯真偽逐條審查',
            html: `
              <div class="rule-box">
                <ul>
                  <li>(A) 錯誤！反例：4 與 9 互質，但兩者都不是質數。</li>
                  <li>(B) 錯誤！4 與 9 的最大公因數就是 1，即 (4, 9) = 1。</li>
                  <li>(C) <strong>正確！相異質數因數只有 1 與自身，故必互質；但互質兩數不一定是質數（如 4 與 9）！</strong> ✅</li>
                  <li>(D) 錯誤！反例：(4, 6, 31) = 1 三數互質，但 (4, 6) = 2，任兩數不一定互質！</li>
                </ul>
              </div>
            `,
            speech: '第三步邏輯審查：兩個相異質數因為只有自己跟 1 兩個因數，所以一定互質；但互質的兩數不一定要是質數，4 跟 9 就是最好的鐵證！所以 (C) 完全正確！'
          },
          {
            badge: '💡 步驟 4：名師避坑與考點歸納',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考選擇題陷阱手冊：</div>
                <p>1. 看到「互質的兩數一定是質數」👉 <strong>錯！</strong>（請搬出 4 與 9 痛擊）</p>
                <p>2. 看到「兩個相異質數一定互質」👉 <strong>對！</strong>（例如 3 與 5，公因數只有 1）</p>
                <p>3. 看到「相鄰的兩個正整數必定互質」👉 <strong>對！</strong>（如 (6, 7) = 1、(100, 101) = 1）</p>
              </div>
            `,
            speech: '避坑總整理：口訣請記好「相異質數必互質，互質不一定皆質數；連續整數必互質，合數互質找四九」！記住這四句話，互質考題保證全對！'
          }
        ]
      },
      {
        id: 3,
        title: '利用短除法與標準分解式求 (180, 135) 的最大公因數',
        source: '2-2 主題 1 求最大公因數雙向方法',
        options: [
          '(A) 3² × 5 = 45',
          '(B) 2² × 3³ × 5 = 540',
          '(C) 3 × 5 = 15',
          '(D) 2² × 3² × 5 = 180'
        ],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 兩大主流解法法則：</div>
                <p>1. <strong>短除法法則</strong>：持續除以兩數的共同質因數，直到最後兩數「互質」，將「左側所有除數相乘」即為最大公因數！</p>
                <p>2. <strong>標準分解式法則</strong>：<strong>「先找出共同的質因數，再取最小的次方」</strong>！</p>
              </div>
            `,
            speech: '求最大公因數有兩大絕招：短除法跟標準分解式！標準分解式的核心口訣超級重要：「先找出共同質因數，再取最小次方」！'
          },
          {
            badge: '📊 步驟 2：短除法階梯與標準分解式對照',
            html: `
              <div class="visual-canvas-card">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; text-align:left;">
                  <div style="background:#f8fafc; padding:14px; border-radius:12px; border:2px solid #bae6fd;">
                    <div style="font-weight:800; color:#0369a1; margin-bottom:8px;">🪜 短除法階梯演算：</div>
                    <div style="font-family:monospace; font-size:1.15rem; line-height:1.6; background:#ffffff; padding:10px; border-radius:8px;">
                      <span style="color:#e11d48; font-weight:800;">3</span> | 180 &nbsp; 135<br>
                      &nbsp; ───────<br>
                      <span style="color:#e11d48; font-weight:800;">3</span> | &nbsp;60 &nbsp; &nbsp;45<br>
                      &nbsp; ───────<br>
                      <span style="color:#e11d48; font-weight:800;">5</span> | &nbsp;20 &nbsp; &nbsp;15<br>
                      &nbsp; ───────<br>
                      &nbsp; &nbsp; &nbsp; 4 &nbsp; &nbsp; 3 &nbsp;👉 (4, 3)=1 互質停止！
                    </div>
                    <div style="margin-top:8px; font-weight:700; color:#0369a1;">
                      左側除數相乘：3 × 3 × 5 = 3² × 5 = <strong>45</strong>
                    </div>
                  </div>
                  <div style="background:#f8fafc; padding:14px; border-radius:12px; border:2px solid #fed7aa;">
                    <div style="font-weight:800; color:#c2410c; margin-bottom:8px;">🔬 標準分解式對決：</div>
                    <div style="font-family:monospace; font-size:1.05rem; line-height:1.8; background:#ffffff; padding:10px; border-radius:8px;">
                      180 = 2² × <span style="background:#fef08a; padding:2px 4px; border-radius:4px;">3²</span> × <span style="background:#bbf7d0; padding:2px 4px; border-radius:4px;">5¹</span><br>
                      135 = &nbsp; &nbsp; &nbsp;<span style="background:#fef08a; padding:2px 4px; border-radius:4px;">3³</span> × <span style="background:#bbf7d0; padding:2px 4px; border-radius:4px;">5¹</span>
                    </div>
                    <div style="margin-top:8px; font-size:0.9rem; line-height:1.5;">
                      • 質因數 2：135 沒有，非共同不取！<br>
                      • 質因數 3：共同質因數，取最小次方 <strong>3²</strong><br>
                      • 質因數 5：共同質因數，取最小次方 <strong>5¹</strong>
                    </div>
                  </div>
                </div>
              </div>
            `,
            speech: '來看短除法：180 跟 135 一起除以 3 得 60 和 45，再除以 3 得 20 和 15，再除以 5 得 4 和 3。4 跟 3 互質了停筆！把左邊的 3 乘 3 乘 5 乘起來就是 45！右邊用標準分解式也是一樣，共同質因數 3 跟 5 取最小次方 3 平方乘 5，算出來也是 45！'
          },
          {
            badge: '🧮 步驟 3：算式結果歸納',
            html: `
              <div class="rule-box">
                <p>由此兩種方法一致得出：</p>
                <p style="font-size:1.25rem; font-weight:900; color:#0369a1; text-align:center; margin:12px 0;">
                  (180, 135) = 3² × 5 = 45
                </p>
                <p>對照選項：(A) 3² × 5 = 45 完全正確！</p>
                <p>注意：(B) 2² × 3³ × 5 = 540 為最小公倍數 [180, 135]，切勿選錯！</p>
              </div>
            `,
            speech: '第三步核對選項：(A) 答案 3 平方乘 5 等於 45 完全命中！注意看 (B) 選項，那是最小公倍數，很多粗心的同學會看錯選到 (B) 去，千萬要張大眼睛看清楚！'
          },
          {
            badge: '💡 步驟 4：名師避坑與口訣密碼',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 標準分解式大反轉陷阱：</div>
                <p>求<strong>「最大」</strong>公因數 ➔ 找<strong>「共同」</strong>質因數 ➔ 取<strong>「最小」</strong>次方！</p>
                <p>因為要「能夠整除所有人」，所以絕對不能包含別人沒有的質因數（如 2²），而且次方只能遷就次方最小的那一位！</p>
              </div>
            `,
            speech: '名師提醒：為什麼求最大公因數反而要取最小次方？因為要大家都除得盡嘛！135 又沒有 2，如果你把 2 放進去，135 怎麼除得盡呢？所以只能拿大家都有的最小次方，這就是除法的真理！'
          }
        ]
      },
      {
        id: 4,
        title: '長 180 公分、寬 135 公分的長方形紙張，切割成大小相同的最大正方形，邊長與個數為何？',
        source: '2-2 主題 3 應用問題：正方形的切割與幾何',
        options: [
          '(A) 正方形邊長 45 公分，共切成 12 個',
          '(B) 正方形邊長 45 公分，共切成 7 個',
          '(C) 正方形邊長 15 公分，共切成 108 個',
          '(D) 正方形邊長 90 公分，共切成 3 個'
        ],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 幾何切割問題核心模型：</div>
                <p>1. <strong>切割成正方形</strong>：正方形四邊等長，要將長方形長與寬完全切盡且無剩餘，則正方形邊長必須同時整除長（180）與寬（135） 👉 <strong>邊長必定是長與寬的「公因數」</strong>！</p>
                <p>2. <strong>最大正方形</strong>：題目要求切割成「最大」的正方形 👉 <strong>邊長就是長與寬的「最大公因數」</strong>！</p>
                <p>3. <strong>最少正方形個數</strong>：邊長最大時，切出來的正方形個數就會最少！</p>
              </div>
            `,
            speech: '幾何應用題登場！要把一張大長方形切成好多個一樣大的正方形，正方形的邊長一定要能整除長跟寬，所以一定是公因數；題目要切成「最大的正方形」，邊長當然就是最大公因數啦！'
          },
          {
            badge: '📊 步驟 2：長方形切割動態幾何網格圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">📐 180 × 135 切割 45 × 45 正方形陣列</div>
                <div style="display:inline-block; border:3px solid #0284c7; background:#bae6fd; border-radius:8px; padding:4px;">
                  <div style="display:grid; grid-template-columns:repeat(4, 55px); grid-template-rows:repeat(3, 55px); gap:4px;">
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">1</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">2</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">3</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">4</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">5</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">6</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">7</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">8</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">9</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">10</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">11</div>
                    <div style="background:#ffffff; border:1px dashed #0284c7; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:800; color:#0369a1;">12</div>
                  </div>
                </div>
                <div style="margin-top:10px; font-weight:700; color:#0369a1;">
                  長邊 180 ÷ 45 = <strong>4 段</strong> ｜ 寬邊 135 ÷ 45 = <strong>3 段</strong> ➔ 總個數 = 4 × 3 = <strong>12 個</strong>
                </div>
              </div>
            `,
            speech: '看這張幾何剖切圖：180 除以 45 等於 4 段，135 除以 45 等於 3 段。橫的切 4 排、直的切 3 列，整張紙就像棋盤一樣，總共切出了 4 乘 3 等於 12 個大正方形！'
          },
          {
            badge: '🧮 步驟 3：算式步驟逐一驗算',
            html: `
              <div class="rule-box">
                <p>1. 求正方形最大邊長：(180, 135) = 45（公分）</p>
                <p>2. 求可切成的個數：</p>
                <p style="padding-left:16px;">長邊可切：180 ÷ 45 = 4（個）</p>
                <p style="padding-left:16px;">寬邊可切：135 ÷ 45 = 3（個）</p>
                <p style="padding-left:16px;"><strong>總個數 = 4 × 3 = 12（個）</strong></p>
                <p>3. 面積驗算法：(180 × 135) ÷ (45 × 45) = 24300 ÷ 2025 = 12（個），驗算完全正確！</p>
              </div>
            `,
            speech: '第三步算式驗算：邊長是 45 公分，長邊分 4 個、寬邊分 3 個，總個數用乘法 4 乘 3 等於 12 個！也可以用大面積除以小正方形面積 2025，同樣等於 12 個，萬無一失！'
          },
          {
            badge: '💡 步驟 4：名師避坑：是 4×3 不是 4+3！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 全國段考最痛失分陷阱：</div>
                <p>很多同學算出 4 與 3 之後，順手寫成 <strong>4 + 3 = 7 個</strong>，直接落入 (B) 的死穴陷阱！</p>
                <p>請記住：二維平面的切割是<strong>「行數 × 列數」的矩陣相乘</strong>，絕對不是相加！</p>
              </div>
            `,
            speech: '名師避坑提醒：這題選項 (B) 故意放 7 個，就是等著抓那些算出 4 跟 3 卻順手相加的同學！它是二維平面陣列，一定要相乘 4 乘 3 等於 12，選 (A) 才是真學霸！'
          }
        ]
      },
      {
        id: 5,
        title: '當兩正整數存在倍數關係時，求最大公因數的極速判定法',
        source: '2-2 主題 1 註記：因倍數特例關係',
        options: [
          '(A) (3, 18) = 18，當兩數有倍數關係時，較大的數就是最大公因數',
          '(B) (3, 18) = 3，當兩數有倍數關係時，較小的數就是最大公因數',
          '(C) (3, 18) = 54，最大公因數永遠等於兩數乘積',
          '(D) (3, 18) = 1，任何兩數的最大公因數都必定為 1'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 課本註記之因倍數特例定理：</div>
                <p>課本第 2-2 節主題 1 明確註記：<strong>「當兩個整數之間存在因數與倍數關係時，則較小的數就是這兩個數的最大公因數！」</strong></p>
                <p>以 3 與 18 為例：因為 18 = 3 × 6，18 是 3 的倍數，3 是 18 的因數。</p>
              </div>
            `,
            speech: '課本裡面有一句超精華的註記：當兩個整數本身就有因倍數關係時，根本連短除法都不用寫，那個比較小的數就是他們的最大公因數！'
          },
          {
            badge: '📊 步驟 2：包含關係圖解演繹',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px; font-size:1.1rem;">🍩 數的包含關係圖解</div>
                <div style="background:#eff6ff; border:2px solid #3b82f6; border-radius:12px; padding:16px; max-width:420px; margin:0 auto;">
                  <div style="font-weight:800; color:#1d4ed8; margin-bottom:8px;">18 的所有因數集合：</div>
                  <div style="margin-bottom:8px;">{ 1, 2, <strong>3</strong>, 6, 9, 18 }</div>
                  <div style="background:#dbeafe; border:2px dashed #2563eb; border-radius:8px; padding:8px; margin-top:8px;">
                    <div style="font-weight:800; color:#1e40af;">3 的所有因數集合：</div>
                    <div>{ 1, <strong>3</strong> }</div>
                    <div style="font-size:0.85rem; color:#1e3a8a; margin-top:4px; font-weight:700;">👉 3 的因數完全被 18 包含！</div>
                  </div>
                </div>
                <div style="margin-top:12px; font-weight:800; color:#16a34a;">
                  共同因數就是 3 的因數 {1, 3}，最大者正是 3 本身！
                </div>
              </div>
            `,
            speech: '看到這個包含圖：18 的因數有 1、2、3、6、9、18；而 3 的因數只有 1 跟 3，全部都在 18 的肚子裡面！所以他們最大的共同因數，當然就是 3 本身啦！'
          },
          {
            badge: '🧮 步驟 3：算式推導與選項判定',
            html: `
              <div class="rule-box">
                <p>短除法秒驗算：</p>
                <div style="font-family:monospace; font-size:1.1rem; padding-left:20px;">
                  3 | 3 &nbsp; 18<br>
                  ───<br>
                  &nbsp; &nbsp; 1 &nbsp; &nbsp;6 &nbsp;👉 (1, 6) = 1 互質！
                </div>
                <p style="margin-top:10px;">左側除數只有 3，故 (3, 18) = 3。</p>
                <p>對照選項：只有 (B) 正確指出「較小的數就是最大公因數」！</p>
              </div>
            `,
            speech: '第三步算式驗算：短除法除以 3，底下直接剩下 1 跟 6 互質，最大公因數就是 3！所以選項 (B) 說「較小的數就是最大公因數」，完全正確！'
          },
          {
            badge: '💡 步驟 4：名師秒殺秘笈：倍數一秒雙殺！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚡ 會考考場秒殺雙寶：</div>
                <p>若 a 是 b 的倍數（a > b）：</p>
                <p>1. <strong>最大公因數 (a, b) = b</strong>（較小數！）</p>
                <p>2. <strong>最小公倍數 [a, b] = a</strong>（較大數！）</p>
                <p>例如：(25, 100) = 25，[25, 100] = 100；(7, 49) = 7，[7, 49] = 49。考場看到直接秒填答案！</p>
              </div>
            `,
            speech: '名師秒殺口訣請收下：「大整除小不用算，小是公因大公倍」！像是 100 跟 25，最大公因數直接寫 25，最小公倍數直接寫 100，零秒出手，這就是實力！'
          }
        ]
      }
    ];


 

    const DIAGRAM_QUESTIONS_LCM = [
      {
        id: 1,
        title: '找出 12 與 18 的公倍數與最小公倍數 [12, 18]',
        source: '2-2 主題 2 重點例題',
        options: [
          '(A) 公倍數只有 36、72 兩個，最小公倍數為 36',
          '(B) 公倍數有無限多個，最小公倍數為 36，所有公倍數皆為 36 的倍數',
          '(C) 最小公倍數是 72，所有公倍數皆為 72 的倍數',
          '(D) [12, 18] 表示最大公因數，數值為 6'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 公倍數核心定義：</div>
                <p>1. <strong>公倍數</strong>：對於兩個或兩個以上的正整數，它們「共同的倍數」稱為公倍數（未特別指明時，倍數指正倍數）。</p>
                <p>2. <strong>最小公倍數</strong>：所有公倍數中數值「最小」的數，以中括號 <strong>[a, b]</strong> 表示！</p>
                <p>3. 正整數的倍數可以一直乘下去，有無窮多個，所以<strong>沒有「最大公倍數」</strong>，只能求「最小公倍數」！</p>
              </div>
            `,
            speech: '歡迎來到最小公倍數展館！我是解說員小玟～這題要找 12 跟 18 的公倍數。大家要記得，倍數是無窮無盡的，所以數學上不可能有最大公倍數，我們只能找最小公倍數，符號是用中括號括起來喔！'
          },
          {
            badge: '📊 步驟 2：數線倍數雷達波首次交會圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#c2410c; margin-bottom:12px; font-size:1.1rem;">📡 12 與 18 倍數雷達波首次交會檢驗</div>
                <div style="text-align:left; background:#fff7ed; padding:12px 16px; border-radius:12px; border:1px solid #fed7aa; margin-bottom:12px;">
                  <div style="font-weight:700; color:#9a3412; margin-bottom:6px;">🔹 12 的倍數步進：</div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap; font-size:0.95rem;">
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">12</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">24</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 36</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">48</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">60</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 72</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">84</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">96</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 108</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">...</span>
                  </div>
                </div>
                <div style="text-align:left; background:#fff7ed; padding:12px 16px; border-radius:12px; border:1px solid #fed7aa;">
                  <div style="font-weight:700; color:#9a3412; margin-bottom:6px;">🔹 18 的倍數步進：</div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap; font-size:0.95rem;">
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">18</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 36</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">54</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 72</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">90</span>
                    <span style="background:#fed7aa; color:#c2410c; padding:3px 10px; border-radius:6px; font-weight:800; border:2px solid #ea580c;">⭐ 108</span>
                    <span style="background:#ffedd5; padding:3px 8px; border-radius:6px;">...</span>
                  </div>
                </div>
                <div style="margin-top:14px; font-weight:800; color:#ea580c; font-size:1.05rem;">
                  👉 共同倍數為 36, 72, 108, 144...；其中最小者為 <strong>[12, 18] = 36</strong>！
                </div>
              </div>
            `,
            speech: '來看倍數雷達圖：12 一步步跳 12、24、36；18 一步步跳 18、36。兩道波第一次撞在一起的地方是 36！這就是最小公倍數！後面撞在一起的 72 跟 108，通通都是 36 的倍數！'
          },
          {
            badge: '🧮 步驟 3：算式歸納與選項辨析',
            html: `
              <div class="rule-box">
                <p><strong>重要概念：所有的公倍數皆為最小公倍數的倍數！</strong></p>
                <p>公倍數數列 = { 36×1, 36×2, 36×3, 36×4 ... } = { 36, 72, 108, 144 ... }</p>
                <p>檢驗選項：(B) 敘述精準無誤，公倍數有無限多個且都是 36 的倍數，選 (B)！</p>
              </div>
            `,
            speech: '第三步算式歸納：因為 36 是最小公倍數，之後所有的公倍數都會是 36 的整數倍。選項 (A) 說只有兩個太荒謬了，選項 (C) 的 72 不是最小的，選項 (D) 符號寫反了。所以選 (B) 滿分！'
          },
          {
            badge: '💡 步驟 4：名師避坑與符號記憶法',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 括號符號會考切勿搞混：</div>
                <p>• <strong>( a, b ) 小括號</strong> ➔ 最大公因數（字數多，括號小）</p>
                <p>• <strong>[ a, b ] 中括號</strong> ➔ 最小公倍數（字數少，括號方正大）</p>
                <p>例：(12, 18) = 6；[12, 18] = 36。考試若看錯括號，整題直接歸零！</p>
              </div>
            `,
            speech: '名師避坑提醒：小括號是最大公因數，中括號是最小公倍數！記住中括號看起來方方正正像積木一樣可以一直往上堆倍數，所以中括號是最小公倍數，千萬不要看錯符號囉！'
          }
        ]
      },
      {
        id: 2,
        title: '利用短除法與標準分解式求 [36, 84] 的最小公倍數',
        source: '2-2 主題 2 兩數的最小公倍數例題',
        options: [
          '(A) 2² × 3 = 12',
          '(B) 2² × 3² × 7 = 252',
          '(C) 2⁴ × 3³ × 7 = 3024',
          '(D) 2² × 3² = 36'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 求兩數最小公倍數兩大黃金口訣：</div>
                <p>1. <strong>短除法</strong>：除以兩數共同公因數直到兩數互質，將<strong>「左側除數」與「底層商數」全數相乘（呈 L 型）</strong>！</p>
                <p>2. <strong>標準分解式</strong>：<strong>「先找出全部的質因數，再取最大的次方」</strong>！</p>
              </div>
            `,
            speech: '求最小公倍數跟最大公因數剛好相反！標準分解式的口訣一定要刻在腦袋裡：「先找出全部的質因數，再取最大的次方」！'
          },
          {
            badge: '📊 步驟 2：L型短除法與次方天秤對決圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; text-align:left;">
                  <div style="background:#f8fafc; padding:14px; border-radius:12px; border:2px solid #fdba74;">
                    <div style="font-weight:800; color:#ea580c; margin-bottom:8px;">🪜 L 型短除法演算：</div>
                    <div style="font-family:monospace; font-size:1.15rem; line-height:1.6; background:#ffffff; padding:10px; border-radius:8px;">
                      <span style="color:#ea580c; font-weight:800;">2</span> | 36 &nbsp; 84<br>
                      &nbsp; ───────<br>
                      <span style="color:#ea580c; font-weight:800;">2</span> | 18 &nbsp; 42<br>
                      &nbsp; ───────<br>
                      <span style="color:#ea580c; font-weight:800;">3</span> | &nbsp;9 &nbsp; 21<br>
                      &nbsp; ───────<br>
                      &nbsp; &nbsp; <span style="color:#2563eb; font-weight:800;">3</span> &nbsp; &nbsp;<span style="color:#2563eb; font-weight:800;">7</span> &nbsp;👉 (3, 7)=1 互質！
                    </div>
                    <div style="margin-top:8px; font-weight:700; color:#ea580c;">
                      L 型相乘：2 × 2 × 3 × 3 × 7 = <strong>2² × 3² × 7 = 252</strong>
                    </div>
                  </div>
                  <div style="background:#f8fafc; padding:14px; border-radius:12px; border:2px solid #cbd5e1;">
                    <div style="font-weight:800; color:#334155; margin-bottom:8px;">🔬 標準分解式取最大次方：</div>
                    <div style="font-family:monospace; font-size:1.05rem; line-height:1.8; background:#ffffff; padding:10px; border-radius:8px;">
                      36 = <span style="background:#fed7aa; padding:2px 4px; border-radius:4px;">2²</span> × <span style="background:#fef08a; padding:2px 4px; border-radius:4px;">3²</span><br>
                      84 = <span style="background:#fed7aa; padding:2px 4px; border-radius:4px;">2²</span> × 3¹ × <span style="background:#bbf7d0; padding:2px 4px; border-radius:4px;">7¹</span>
                    </div>
                    <div style="margin-top:8px; font-size:0.9rem; line-height:1.5;">
                      • 全部質因數包含：<strong>2, 3, 7</strong>（通通要！）<br>
                      • 質因數 2：最大次方取 <strong>2²</strong><br>
                      • 質因數 3：最大次方取 <strong>3²</strong><br>
                      • 質因數 7：最大次方取 <strong>7¹</strong>
                    </div>
                  </div>
                </div>
              </div>
            `,
            speech: '看短除法：36 跟 84 除以 2 得 18 和 42，再除以 2 得 9 和 21，再除以 3 得 3 和 7。3 跟 7 互質停筆！注意是 L 型全部連乘，2 乘 2 乘 3 乘 3 乘 7 等於 252！右邊標準分解式找全部質因數 2、3、7 的最大次方，也是 2 平方乘 3 平方乘 7 等於 252！'
          },
          {
            badge: '🧮 步驟 3：算式結果歸納',
            html: `
              <div class="rule-box">
                <p>兩方法均驗證得到：</p>
                <p style="font-size:1.25rem; font-weight:900; color:#ea580c; text-align:center; margin:12px 0;">
                  [36, 84] = 2² × 3² × 7 = 252
                </p>
                <p>對照選項：(B) 2² × 3² × 7 = 252 命中！</p>
                <p>注意：(A) 2² × 3 = 12 是最大公因數 (36, 84)，不要選成公因數喔！</p>
              </div>
            `,
            speech: '第三步對照選項：(B) 選項 2 平方乘 3 平方乘 7 等於 252，正解無誤！(A) 選項是最大公因數 12，題目問的是最小公倍數，選 (B)！'
          },
          {
            badge: '💡 步驟 4：名師避坑大口訣',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">🥊 最大公因數 VS 最小公倍數 對照表：</div>
                <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:0.95rem;">
                  <tr style="background:#f1f5f9; font-weight:800;">
                    <th style="padding:6px; border:1px solid #cbd5e1;">類別</th>
                    <th style="padding:6px; border:1px solid #cbd5e1;">標準分解式法則</th>
                    <th style="padding:6px; border:1px solid #cbd5e1;">短除法取法</th>
                  </tr>
                  <tr>
                    <td style="padding:6px; border:1px solid #cbd5e1; font-weight:700; color:#0284c7;">最大公因數 ( )</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">取<strong>共同</strong>質因數、<strong>最小</strong>次方</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">只乘<strong>左側</strong>除數（I 型）</td>
                  </tr>
                  <tr>
                    <td style="padding:6px; border:1px solid #cbd5e1; font-weight:700; color:#ea580c;">最小公倍數 [ ]</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">取<strong>全部</strong>質因數、<strong>最大</strong>次方</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">連底層商數<strong>全部乘</strong>（L 型）</td>
                  </tr>
                </table>
              </div>
            `,
            speech: '名師表格請截圖記住：最大公因數看共同取小次方、只乘左邊 I 型；最小公倍數看全部取大次方、連底相乘 L 型！清清楚楚，絕不混淆！'
          }
        ]
      },
      {
        id: 3,
        title: '利用短除法求三數 15、18、30 的最小公倍數 [15, 18, 30]',
        source: '2-2 主題 2 三數的最小公倍數關鍵步驟',
        options: [
          '(A) 先除三數公因數 3，再除任兩數公因數，除不盡者照抄，結果為 2 × 3² × 5 = 90',
          '(B) 只能除三數的共同公因數 3，結果為 3 × 5 × 6 × 10 = 900',
          '(C) 任意兩數不能再除，最小公倍數等於最大公因數 3',
          '(D) 直接三數相乘 15 × 18 × 30 = 8100'
        ],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 三個數求最小公倍數的短除法鐵律：</div>
                <p>1. <strong>第一階段</strong>：先除以「三個數」的公因數。</p>
                <p>2. <strong>第二階段（最關鍵！）</strong>：再除以「任意兩個數」的公因數，<strong>除不盡的數字必須「照抄移下來」</strong>！</p>
                <p>3. 一路除到最後底層的所有數字<strong>「兩兩互質」</strong>才能停止！</p>
              </div>
            `,
            speech: '這題是國中數學全台失分率最高的大魔王題！三個數求最小公倍數，除完三個數的公因數之後，只要其中任意兩個數還有公因數，就必須繼續除，除不盡的數字乖乖抄下來！'
          },
          {
            badge: '📊 步驟 2：三階短除法分步圖解演繹',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#c2410c; margin-bottom:12px; font-size:1.1rem;">🪜 15、18、30 短除法三階完整演練</div>
                <div style="font-family:monospace; font-size:1.15rem; line-height:1.7; background:#ffffff; padding:12px; border-radius:10px; border:2px solid #fdba74; max-width:440px; margin:0 auto; text-align:left;">
                  <span style="color:#ea580c; font-weight:800;">3</span> | 15 &nbsp; 18 &nbsp; 30 &nbsp;👉 第1步：三數同除以 3<br>
                  &nbsp; ───────────<br>
                  <span style="color:#2563eb; font-weight:800;">2</span> | &nbsp;5 &nbsp; &nbsp;6 &nbsp; 10 &nbsp;👉 第2步：6與10除以2，<span style="background:#fee2e2; color:#b91c1c; padding:1px 4px; border-radius:4px;">5照抄！</span><br>
                  &nbsp; ───────────<br>
                  <span style="color:#16a34a; font-weight:800;">5</span> | &nbsp;5 &nbsp; &nbsp;3 &nbsp; &nbsp;5 &nbsp;👉 第3步：5與5除以5，<span style="background:#fee2e2; color:#b91c1c; padding:1px 4px; border-radius:4px;">3照抄！</span><br>
                  &nbsp; ───────────<br>
                  &nbsp; &nbsp; &nbsp;<span style="color:#7c3aed; font-weight:800;">1 &nbsp; &nbsp;3 &nbsp; &nbsp;1</span> &nbsp;👉 底層 1, 3, 1 兩兩互質，大功告成！
                </div>
                <div style="margin-top:12px; font-weight:800; color:#ea580c;">
                  L 型連乘 = 3 × 2 × 5 × 1 × 3 × 1 = <strong>2 × 3² × 5 = 90</strong>！
                </div>
              </div>
            `,
            speech: '看清楚每一步：第一步除以 3 得 5、6、10；第二步注意！6 跟 10 都是偶數，除以 2 得到 3 和 5，除不盡的 5 直接照抄移下來！第三步 5 跟 5 再除以 5，3 照抄移下來！最後底層是 1、3、1 兩兩互質，全部 L 型乘起來等於 90！'
          },
          {
            badge: '🧮 步驟 3：標準分解式雙向驗算',
            html: `
              <div class="rule-box">
                <p>用標準分解式核對：</p>
                <div style="font-family:monospace; font-size:1.05rem; padding-left:16px;">
                  15 = 3 × 5<br>
                  18 = 2 × 3²<br>
                  30 = 2 × 3 × 5
                </div>
                <p style="margin-top:8px;">全部質因數為 2, 3, 5；最大次方分別為 2¹, 3², 5¹。</p>
                <p style="font-size:1.15rem; font-weight:800; color:#ea580c; margin-top:6px;">
                  [15, 18, 30] = 2 × 3² × 5 = 90
                </p>
                <p>兩方法完全吻合！正解為 (A)！</p>
              </div>
            `,
            speech: '第三步我們用標準分解式檢查：15 是 3 乘 5，18 是 2 乘 3 平方，30 是 2 乘 3 乘 5。挑全部質因數 2、3、5 的最大次方，也是 2 乘 3 平方乘 5 等於 90！完全正確，選 (A)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：停在第一步直接扣 10 分！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 90% 同學曾踩過的深坑：</div>
                <p>許多同學第一步除完 3 得到 5、6、10，發現「三個數沒有共同因數了」，就誤以為算完了！</p>
                <p>如果此時乘起來：3 × 5 × 6 × 10 = 900 ➔ <strong>直接選 (B) 零分！</strong></p>
                <p>請牢記：求<strong>「最大公因數」</strong>才是三個數沒有公因數就停止（此時 (15, 18, 30) = 3）；但求<strong>「最小公倍數」</strong>必須除到「任兩個數都互質」為止！</p>
              </div>
            `,
            speech: '會考避坑警告：選項 (B) 算出 900，那是全台灣每年段考都有無數人掉進去的死亡陷阱！如果只除三數公因數就停筆乘起來，算出來的是錯的！求最小公倍數一定要除到任兩數互質，這題選 (A)！'
          }
        ]
      },
      {
        id: 4,
        title: '兩正整數乘積定理：若 a = 3 × 5² × 7，b = 2 × 3² × 5，則 (a, b) × [a, b] 等於何者？',
        source: '2-2 主題 2 最大公因數與最小公倍數的乘積',
        options: [
          '(A) a + b',
          '(B) a × b，即 2 × 3³ × 5³ × 7',
          '(C) (a × b) ÷ 2',
          '(D) a² × b²'
        ],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 兩正整數乘積核心定理：</div>
                <p>課本第 2-2 節主題 2 核心公式：<strong>任意兩正整數的最大公因數與最小公倍數的乘積等於兩數的乘積！</strong></p>
                <p style="font-size:1.25rem; font-weight:900; color:#ea580c; text-align:center; margin:10px 0;">
                  ( a, b ) × [ a, b ] = a × b
                </p>
              </div>
            `,
            speech: '接下來是數學史上最優雅的公式之一！任意兩個正整數，他們的最大公因數乘以最小公倍數，結果百分之百等於這兩個數字自己的乘積，也就是小括號乘中括號等於 a 乘 b！'
          },
          {
            badge: '📊 步驟 2：質因數次方拼圖圖解演繹',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#ea580c; margin-bottom:12px; font-size:1.1rem;">🧩 次方加總天秤演繹：min + max = 總次方</div>
                <div style="text-align:left; background:#f8fafc; padding:12px; border-radius:10px; font-family:monospace; line-height:1.7;">
                  a = 2⁰ × 3¹ × 5² × 7¹<br>
                  b = 2¹ × 3² × 5¹ × 7⁰<br>
                  ──────────────────────<br>
                  (a, b) = 取最小次方 = 2⁰ × 3¹ × 5¹ × 7⁰<br>
                  [a, b] = 取最大次方 = 2¹ × 3² × 5² × 7¹<br>
                  ──────────────────────<br>
                  <strong>(a,b) × [a,b] 次方相加：</strong><br>
                  • 2 的次方：0 + 1 = <strong>1</strong><br>
                  • 3 的次方：1 + 2 = <strong>3</strong><br>
                  • 5 的次方：2 + 1 = <strong>3</strong><br>
                  • 7 的次方：1 + 0 = <strong>1</strong>
                </div>
                <div style="margin-top:10px; font-weight:800; color:#16a34a;">
                  相乘結果 = 2¹ × 3³ × 5³ × 7¹ ➔ 恰好等於 a × b！
                </div>
              </div>
            `,
            speech: '為什麼這條公式永遠成立？看次方對照：算最大公因數拿小次方，算最小公倍數拿大次方。兩邊一乘，指數相加，小次方加大家次方剛好就是 a 跟 b 次方的總和！天秤兩端完美平衡！'
          },
          {
            badge: '🧮 步驟 3：算式計算逐一核對',
            html: `
              <div class="rule-box">
                <p>直接計算：</p>
                <p>(a, b) = 3 × 5</p>
                <p>[a, b] = 2 × 3² × 5² × 7</p>
                <p>(a, b) × [a, b] = (3 × 5) × (2 × 3² × 5² × 7) = <strong>2 × 3³ × 5³ × 7 = a × b</strong></p>
                <p>對照選項：(B) 完全命中定理！</p>
              </div>
            `,
            speech: '第三步算式核對：把 (a,b) 的 3 乘 5，跟 [a,b] 乘起來，整理之後剛好是 2 乘 3 的三次方乘 5 的三次方乘 7，完全等於 a 乘 b！選 (B) 一秒過關！'
          },
          {
            badge: '💡 步驟 4：名師避坑：未知數題型的救命公式！',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚡ 會考求未知數的逆天捷徑：</div>
                <p>若題目出：「已知兩數乘積為 720，最大公因數為 6，求最小公倍數為何？」</p>
                <p>傳統方法：辛苦列式猜數字 ➔ 超級浪費時間！</p>
                <p>名師公式法：直接代入 <strong>[a, b] = (a × b) ÷ (a, b)</strong> = 720 ÷ 6 = <strong>120</strong>！3 秒鐘秒解！</p>
              </div>
            `,
            speech: '名師補充這條公式的真正威力：當考試說兩數乘積是 720、最大公因數是 6，問最小公倍數是多少？千萬不要去猜那兩個數字！直接把 720 除以 6，3 秒鐘算出 120，這就是公式的強大！'
          }
        ]
      },
      {
        id: 5,
        title: '任意三個正整數的最大公因數與最小公倍數乘積，是否等於三數的乘積？',
        source: '2-2 補充重點 2：三數乘積不一定等於定理',
        options: [
          '(A) 一定等於，(a, b, c) × [a, b, c] = a × b × c 永遠成立',
          '(B) 一定小於，乘積永遠比三數乘積小',
          '(C) 不一定等於！可能相等，也可能不相等（如 3、5、6 就不相等）',
          '(D) 一定大於，因為最小公倍數被放大了'
        ],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 課本補充重點 2 明確宣示：</div>
                <p><strong>「任意三個正整數的最大公因數與最小公倍數的乘積，『不一定等於』三數的乘積！」</strong></p>
                <p>許多同學學了兩數公式 (a, b) × [a, b] = a × b，就直接類推「以為三個數也成立」，這是會考最致命的思維盲點！</p>
              </div>
            `,
            speech: '注意！這題是全國會考的殺手級陷阱題！兩數公式 (a,b) 乘 [a,b] 等於 ab，那三個數呢？很多人想都不想就覺得三個數也成立，大錯特錯！課本特別用黑體字註記：三數乘積「不一定等於」！'
          },
          {
            badge: '📊 步驟 2：課本兩組權威案例對照圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#c2410c; margin-bottom:12px; font-size:1.1rem;">⚖️ 課本範例兩組案例嚴格檢驗</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; text-align:left;">
                  <div style="background:#ecfdf5; border:2px solid #10b981; padding:12px; border-radius:10px;">
                    <div style="font-weight:800; color:#047857;">案例 1：a=3, b=5, c=7（相等）</div>
                    <div style="font-size:0.9rem; margin-top:6px; line-height:1.6;">
                      • (3, 5, 7) = 1<br>
                      • [3, 5, 7] = 3 × 5 × 7 = 105<br>
                      • (a,b,c) × [a,b,c] = 1 × 105 = <strong>105</strong><br>
                      • a × b × c = 3 × 5 × 7 = <strong>105</strong><br>
                      👉 此時兩者<strong>相等 ✅</strong>！
                    </div>
                  </div>
                  <div style="background:#fff1f2; border:2px solid #f43f5e; padding:12px; border-radius:10px;">
                    <div style="font-weight:800; color:#be123c;">案例 2：a=3, b=5, c=6（不相等！）</div>
                    <div style="font-size:0.9rem; margin-top:6px; line-height:1.6;">
                      • (3, 5, 6) = 1<br>
                      • [3, 5, 6] = 30<br>
                      • (a,b,c) × [a,b,c] = 1 × 30 = <strong style="color:#e11d48;">30</strong><br>
                      • a × b × c = 3 × 5 × 6 = <strong style="color:#e11d48;">90</strong><br>
                      👉 <strong>30 ≠ 90，兩者不相等 ❌！</strong>
                    </div>
                  </div>
                </div>
              </div>
            `,
            speech: '看課本給的兩組案例：第一組 3、5、7，算出來剛好都是 105，相等；可是第二組 3、5、6，最大公因數是 1，最小公倍數是 30，相乘是 30；可是三數乘積是 90！30 根本不等於 90！一個反例就能推翻，所以答案是「不一定等於」！'
          },
          {
            badge: '🧮 步驟 3：邏輯歸納與真假研判',
            html: `
              <div class="rule-box">
                <p>既然存在「相等」的情況（如 3, 5, 7），也存在「不相等」的情況（如 3, 5, 6）：</p>
                <p>因此在數學邏輯上，只能下結論為<strong>「不一定等於」</strong>！</p>
                <p>若說「一定等於」或「一定小於」皆屬以偏概全的錯誤命題！正解為 (C)！</p>
              </div>
            `,
            speech: '第三步邏輯歸納：既然有的時候相等、有的時候不相等，數學上的標準說法就是「不一定等於」！千萬不能武斷說一定等於或一定小於，所以選 (C) 完全正確！'
          },
          {
            badge: '💡 步驟 4：名師避坑：為什麼三數公式會失效？',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">🔬 深入本質：為什麼三數乘積不等於？</div>
                <p>在兩數中，每個質因數不是分給小括號（min），就是分給中括號（max），兩者加起來剛好是所有質因數。</p>
                <p>但在三數中，質因數可能在「其中兩數」重複出現（例如 3 和 6 都有因數 3），短除法時被化簡掉了，沒有被算三次！因此<strong>三數的乘積會把公因數多乘了好幾次</strong>，導致 a×b×c 往往遠大於乘積！</p>
              </div>
            `,
            speech: '想知道為什麼會失效嗎？因為 3 跟 6 裡面都有 3，算最小公倍數時只算了一次 3，可是 a 乘 b 乘 c 卻把 3 乘了兩次！所以三個數絕對不能套兩數公式，牢記 3、5、6 這個反例保平安！'
          }
        ]
      },
      {
        id: 6,
        title: '用長 12 公分、寬 18 公分的長方形拼成一個最小的大正方形，邊長與卡片數為何？',
        source: '2-2 主題 3 應用問題：正方形的拼合與幾何',
        options: [
          '(A) 正方形邊長 36 公分，最少需要 6 張卡片',
          '(B) 正方形邊長 36 公分，最少需要 5 張卡片',
          '(C) 正方形邊長 72 公分，最少需要 24 張卡片',
          '(D) 正方形邊長 6 公分，最少需要 6 張卡片'
        ],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 幾何拼合問題核心模型：</div>
                <p>1. <strong>拼成大正方形</strong>：大正方形邊長是由很多張長方形的長（12）與寬（18）拼疊而成，因此正方形邊長必定是長與寬的<strong>「公倍數」</strong>！</p>
                <p>2. <strong>最小大正方形</strong>：題目要求「最小」的大正方形 ➔ <strong>邊長就是長與寬的「最小公倍數」</strong>！</p>
                <p>3. <strong>卡片張數計算</strong>：等於「橫排張數 × 縱排張數」，即 (正方形邊長 ÷ 長) × (正方形邊長 ÷ 寬)！</p>
              </div>
            `,
            speech: '幾何拼圖大題登場！這次是要拿小長方形卡片拼成大正方形，因為邊長是拼出來的、越變越大，所以要找公倍數；題目要拼「最小的大正方形」，邊長當然就是最小公倍數囉！'
          },
          {
            badge: '📊 步驟 2：長方形拼合動態幾何網格圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#ea580c; margin-bottom:12px; font-size:1.1rem;">🧱 12 × 18 卡片拼合 36 × 36 大正方形陣列</div>
                <div style="display:inline-block; border:3px solid #ea580c; background:#ffedd5; border-radius:8px; padding:4px;">
                  <div style="display:grid; grid-template-columns:repeat(3, 70px); grid-template-rows:repeat(2, 70px); gap:4px;">
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 1</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 2</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 3</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 4</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 5</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                    <div style="background:#ffffff; border:1px solid #ea580c; border-radius:4px; display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; color:#c2410c;">
                      <span>卡片 6</span>
                      <small style="font-size:0.75rem; color:#64748b;">12×18</small>
                    </div>
                  </div>
                </div>
                <div style="margin-top:10px; font-weight:700; color:#ea580c;">
                  橫排（長 12 公分）：36 ÷ 12 = <strong>3 張</strong> ｜ 縱排（寬 18 公分）：36 ÷ 18 = <strong>2 張</strong> ➔ 總張數 = 3 × 2 = <strong>6 張</strong>
                </div>
              </div>
            `,
            speech: '看這張拼磚圖：12 跟 18 的最小公倍數是 36 公分，這就是大正方形的邊長！橫向排 36 除以 12 等於 3 張，縱向排 36 除以 18 等於 2 張，總共排成了 3 乘 2 等於 6 張卡片！'
          },
          {
            badge: '🧮 步驟 3：算式計算與面積雙驗算',
            html: `
              <div class="rule-box">
                <p>1. 求正方形最小邊長：[12, 18] = 36（公分）</p>
                <p>2. 求最少需要卡片張數：</p>
                <p style="padding-left:16px;">橫向需要：36 ÷ 12 = 3（張）</p>
                <p style="padding-left:16px;">縱向需要：36 ÷ 18 = 2（張）</p>
                <p style="padding-left:16px;"><strong>最少張數 = 3 × 2 = 6（張）</strong></p>
                <p>3. 面積雙重驗算：大正方形面積 = 36 × 36 = 1296 平方公分；每張卡片面積 = 12 × 18 = 216 平方公分；1296 ÷ 216 = <strong>6 張</strong>，完全相符！故選 (A)！</p>
              </div>
            `,
            speech: '第三步算式核對：邊長是 36 公分，橫的排 3 張、直的排 2 張，總張數 3 乘 2 等於 6 張！用大面積 1296 除以小卡片面積 216，也剛好等於 6 張，驗算百分之百正確，選 (A)！'
          },
          {
            badge: '💡 步驟 4：名師避坑：切割 VS 拼合終極大對決',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚡ 切割 vs 拼合 一秒判別心法：</div>
                <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:0.95rem;">
                  <tr style="background:#f1f5f9; font-weight:800;">
                    <th style="padding:6px; border:1px solid #cbd5e1;">題型特徵</th>
                    <th style="padding:6px; border:1px solid #cbd5e1;">思考方向</th>
                    <th style="padding:6px; border:1px solid #cbd5e1;">求取目標</th>
                    <th style="padding:6px; border:1px solid #cbd5e1;">數量公式</th>
                  </tr>
                  <tr>
                    <td style="padding:6px; border:1px solid #cbd5e1; font-weight:700; color:#0284c7;">長方形「切成」正方形</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">圖形變小</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">求<strong>最大公因數</strong></td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">(長÷邊長) × (寬÷邊長)</td>
                  </tr>
                  <tr>
                    <td style="padding:6px; border:1px solid #cbd5e1; font-weight:700; color:#ea580c;">長方形「拼成」正方形</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">圖形變大</td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">求<strong>最小公倍數</strong></td>
                    <td style="padding:6px; border:1px solid #cbd5e1;">(邊長÷長) × (邊長÷寬)</td>
                  </tr>
                </table>
              </div>
            `,
            speech: '最後的名師心法大統整：大長方形「切小」找公因數，小長方形「拼大」找公倍數！看清楚題目是切還是拼，公式直接代進去，會考幾何應用題十拿九穩！'
          }
        ]
      }
    ];


const DIAGRAM_QUESTIONS_DATA = [
      {
        id: 1,
        title: '筆記本每本售價超過 10 元，小錦花費 36 元，小勳花費可能為何？',
        source: '會考 107',
        options: ['(A) 16 元', '(B) 27 元', '(C) 30 元', '(D) 48 元'],
        ans: 3,
        steps: [
          {
            badge: '🔍 步驟 1：審題關鍵線索拆解',
            html: `
              <div class="rule-box important">
                <div class="rule-title">🎯 抓住兩大核心關鍵字：</div>
                <p>1. <strong>「每本售價相等」且「小錦花 36 元」</strong> 👉 筆記本單價必定是 <strong>36 的因數</strong>！</p>
                <p>2. <strong>「售價超過 10 元」</strong> 👉 單價因數必須 <strong>> 10</strong>！</p>
                <p>3. <strong>「小勳的花費」</strong> 👉 必定是筆記本單價的整數倍數！</p>
              </div>
            `,
            speech: '第一步審題：筆記本每本價格一樣，小錦花了36元，所以每本單價一定是36的因數；而且單價超過10元，因此單價只能從36大於10的因數裡面找！'
          },
          {
            badge: '📊 步驟 2：彩虹因數圖解過濾',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px;">36 的所有正因數彩虹篩選檢驗</div>
                <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; font-size:1.1rem; font-weight:800;">
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">1</span>
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">2</span>
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">3</span>
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">4</span>
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">6</span>
                  <span style="opacity:0.35; text-decoration:line-through; padding:6px 10px; background:#f1f5f9; border-radius:8px;">9</span>
                  <span style="border:2px solid #22c55e; background:#dcfce7; color:#15803d; padding:6px 12px; border-radius:8px; transform:scale(1.1);">⭐ 12</span>
                  <span style="border:2px solid #22c55e; background:#dcfce7; color:#15803d; padding:6px 12px; border-radius:8px; transform:scale(1.1);">⭐ 18</span>
                  <span style="border:2px solid #22c55e; background:#dcfce7; color:#15803d; padding:6px 12px; border-radius:8px; transform:scale(1.1);">⭐ 36</span>
                </div>
                <div style="margin-top:14px; font-weight:700; color:#dc2626;">
                  👉 符合「大於 10 元」的單價只有三種可能：<strong>12 元、18 元 或 36 元</strong>！
                </div>
              </div>
            `,
            speech: '第二步視覺圖解：把36的所有因數排出來，1到9都不超過10元全部剔除！只剩下12元、18元、36元三種可能！'
          },
          {
            badge: '🧮 步驟 3：選項倍數逐一驗算',
            html: `
              <div class="rule-box">
                <p>小勳的花費必定是 <strong>12、18 或 36 的倍數</strong>：</p>
                <ul>
                  <li>(A) 16 元：16 ÷ 12 = 1...4（不整除 ❌）</li>
                  <li>(B) 27 元：27 ÷ 12 = 2...3，27 ÷ 18 = 1...9（不整除 ❌）</li>
                  <li>(C) 30 元：30 ÷ 12 = 2...6，30 ÷ 18 = 1...12（不整除 ❌）</li>
                  <li>(D) 48 元：<strong>48 ÷ 12 = 4（整除！即單價 12 元時買了 4 本）</strong> ✅</li>
                </ul>
                <p style="font-size:1.1rem; font-weight:800; color:#15803d; margin-top:8px;">結論：小勳的花費可能為 48 元，選 (D)！</p>
              </div>
            `,
            speech: '第三步算式驗算：小勳的花費必須是12、18或36的整數倍。檢驗四個選項，只有48是12的4倍，代表單價12元時小勳買了4本！故選D！'
          },
          {
            badge: '💡 步驟 4：名師避坑與會考秘笈',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考常客警示：</div>
                <p>1. <strong>漏看「超過 10 元」</strong>：很多同學看到 36 就以為單價是 1、2、3、4、6、9 元，導致選到錯誤選項！</p>
                <p>2. <strong>生活情境結合</strong>：因倍數在會考中最常偽裝成「買東西整數本」、「分裝糖果不剩餘」的生活題，只要牢記<strong>「總額 = 單價 × 數量」</strong>，即為因倍數標準型！</p>
              </div>
            `,
            speech: '名師避坑提醒：本題最容易失分的地方就是粗心漏看超過10元。記住，總花費等於單價乘以數量，就是標準的因倍數題目！'
          }
        ]
      },
      {
        id: 2,
        title: '有多少個正整數是 18 的倍數，同時也是 216 的因數？',
        source: '會考 112',
        options: ['(A) 2', '(B) 6', '(C) 10', '(D) 12'],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：代數假設與條件定義',
            html: `
              <div class="rule-box important">
                <p>設此正整數為 <span class="math-formula">k</span>：</p>
                <p>1. <span class="math-formula">k</span> 是 18 的倍數 👉 可以令 <strong>k = 18 × m</strong>（其中 m 為正整數 1, 2, 3...）</p>
                <p>2. <span class="math-formula">k</span> 是 216 的因數 👉 代表 <strong>216 ÷ k 必須是整數</strong>！</p>
              </div>
            `,
            speech: '第一步代數假設：設這個數為k。因為k是18的倍數，可以寫成18乘以m；同時k又是216的因數，代表216除以k必須能整除！'
          },
          {
            badge: '📊 步驟 2：縮小目標至商數 m 的因數',
            html: `
              <div class="visual-canvas-card">
                <div style="font-size:1.1rem; font-weight:800; color:#0369a1; margin-bottom:12px;">將 k = 18 × m 代入整除式：</div>
                <div style="background:#e0f2fe; padding:12px 20px; border-radius:12px; font-size:1.3rem; font-weight:800; color:#0f172a;">
                  216 ÷ (18 × m) = (216 ÷ 18) ÷ m = <span style="color:#dc2626;">12 ÷ m</span>
                </div>
                <div style="margin-top:14px; font-weight:700; color:#334155;">
                  因為必須整除，所以 <strong>m 必定是 12 的正因數</strong>！
                </div>
              </div>
            `,
            speech: '第二步巧妙化簡：把18乘m代入，216除以18等於12，算式化簡為12除以m！這說明m必須是12的正因數！'
          },
          {
            badge: '🧮 步驟 3：列舉 12 的因數與對應正整數',
            html: `
              <div class="rule-box">
                <p>正整數 12 的正因數共有 <strong>6 個</strong>：<strong>1、2、3、4、6、12</strong></p>
                <p>對應符合條件的 k = 18 × m 分別為：</p>
                <ul>
                  <li>m = 1 👉 k = 18 × 1 = <strong>18</strong></li>
                  <li>m = 2 👉 k = 18 × 2 = <strong>36</strong></li>
                  <li>m = 3 👉 k = 18 × 3 = <strong>54</strong></li>
                  <li>m = 4 👉 k = 18 × 4 = <strong>72</strong></li>
                  <li>m = 6 👉 k = 18 × 6 = <strong>108</strong></li>
                  <li>m = 12 👉 k = 18 × 12 = <strong>216</strong></li>
                </ul>
                <p style="font-size:1.1rem; font-weight:800; color:#15803d;">共計 6 個！選 (B)！</p>
              </div>
            `,
            speech: '第三步展開：12的正因數有1、2、3、4、6、12共6個，對應出來符合條件的正整數就是18、36、54、72、108、216，剛好6個！選B！'
          },
          {
            badge: '💡 步驟 4：名師秒殺公式',
            html: `
              <div class="rule-box important">
                <div class="rule-title">⚡ 會考秒殺金鑰：</div>
                <p>當題目問「同時是 A 的倍數、又是 B 的因數之個數」時（其中 B 是 A 的倍數）：</p>
                <p style="font-size:1.15rem; font-weight:800; color:#0369a1; text-align:center;">
                  答案個數 ＝ <span style="color:#dc2626;">(B ÷ A) 的正因數個數</span>！
                </p>
                <p>本題直接算：216 ÷ 18 = 12。求 12 的正因數個數：12 = 2² × 3¹ 👉 (2+1) × (1+1) = 3 × 2 = <strong>6 個</strong>！5 秒秒殺！</p>
              </div>
            `,
            speech: '名師秒殺絕招：同時是A的倍數又是B的因數，個數直接等於B除以A的正因數個數！216除以18等於12，12的正因數有6個，5秒鐘就能秒殺出答案！'
          }
        ]
      },
      {
        id: 3,
        title: '1～30號紙牌，先拿掉3的倍數，再拿掉2的倍數，剩下的第5張為何？',
        source: '基Ⅰ 96',
        options: ['(A) 7', '(B) 11', '(C) 13', '(D) 17'],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：提煉排除條件',
            html: `
              <div class="rule-box important">
                <p>1. 拿掉 3 的倍數 ➔ 排除 3, 6, 9, 12, 15, 18, 21, 24, 27, 30</p>
                <p>2. 拿掉 2 的倍數 ➔ 排除所有偶數 2, 4, 6, 8, 10...</p>
                <p>👉 <strong>最後剩下的紙牌特徵：既不是 2 的倍數（必須是奇數），也不是 3 的倍數！</strong></p>
              </div>
            `,
            speech: '第一步審題：拿掉3的倍數，再拿掉2的倍數，代表剩下的紙牌必須同時不是2的倍數、也不是3的倍數，也就是不能被2整除也不能被3整除的奇數！'
          },
          {
            badge: '📊 步驟 2：骨牌式逐步過濾圖解',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:10px;">由小到大檢驗奇數：</div>
                <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px; max-width:400px; margin:0 auto; font-weight:800;">
                  <div style="background:#dcfce7; border:2px solid #22c55e; padding:8px; border-radius:8px;">第 1 張: 1</div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px; border-radius:8px; text-decoration:line-through;">3 (3倍)</div>
                  <div style="background:#dcfce7; border:2px solid #22c55e; padding:8px; border-radius:8px;">第 2 張: 5</div>
                  <div style="background:#dcfce7; border:2px solid #22c55e; padding:8px; border-radius:8px;">第 3 張: 7</div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px; border-radius:8px; text-decoration:line-through;">9 (3倍)</div>
                  <div style="background:#dcfce7; border:2px solid #22c55e; padding:8px; border-radius:8px;">第 4 張: 11</div>
                  <div style="background:#fef08a; border:3px solid #eab308; padding:8px; border-radius:8px; transform:scale(1.08); color:#854d0e;">⭐ 第 5 張: 13</div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px; border-radius:8px; text-decoration:line-through;">15 (3倍)</div>
                  <div style="background:#f1f5f9; padding:8px; border-radius:8px;">第 6 張: 17</div>
                  <div style="background:#f1f5f9; padding:8px; border-radius:8px;">第 7 張: 19</div>
                </div>
              </div>
            `,
            speech: '第二步逐步檢驗：偶數全部去掉，只看奇數。1是第一張；3是3的倍數拿掉；5是第二張；7是第三張；9是3的倍數拿掉；11是第四張；13就是我們要找的第五張！'
          },
          {
            badge: '🧮 步驟 3：鎖定第 5 張答案',
            html: `
              <div class="rule-box">
                <p>前 5 張合格的紙牌號碼依次為：</p>
                <p style="font-size:1.2rem; font-weight:800; color:#0369a1;">
                  1 ➔ 5 ➔ 7 ➔ 11 ➔ <span style="color:#dc2626;">13</span>
                </p>
                <p>因此第 5 張紙牌的號碼為 <strong>13</strong>！正確答案選 (C)！</p>
              </div>
            `,
            speech: '第三步列出結果：前五張號碼分別是1、5、7、11、13，所以第5張紙牌號碼就是13，選C！'
          },
          {
            badge: '💡 步驟 4：名師避坑指南',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 最常犯的粗心錯誤：把「1」漏掉了！</div>
                <p>很多同學誤以為「拿掉倍數」是從質數開始，誤把 1 當作不存在，從 5 開始算起，就會算成第 5 張是 17 而選到 (D)！</p>
                <p>請務必記住：<strong>1 是正整數，1 不是 2 的倍數，也不是 3 的倍數，所以 1 絕對保留在牌堆中！</strong></p>
              </div>
            `,
            speech: '名師避坑警示：這題最容易粗心的人，就是把1給漏掉了！1既不是2的倍數也不是3的倍數，所以1一定在裡面！千萬不要從5開始算喔！'
          }
        ]
      },
      {
        id: 4,
        title: '若 45 可分解為 a × b，其中 a、b 均為正整數，則 a + b 不可能是何者？',
        source: '基Ⅱ 92',
        options: ['(A) 46', '(B) 42', '(C) 18', '(D) 14'],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：題意轉化為因數配對',
            html: `
              <div class="rule-box important">
                <p>題目說：<span class="math-formula">45 = a × b</span>（a, b 均為正整數）</p>
                <p>這正是標準的<strong>「找出 45 的所有乘積因數對」</strong>！</p>
                <p>我們只要將 45 寫成兩個正整數相乘的所有可能組合列出，再分別計算 <span class="math-formula">a + b</span> 即可！</p>
              </div>
            `,
            speech: '第一步審題：45等於a乘b，代表a和b就是45的因數配對！我們把所有乘法組合列出來，再把它們加起來看總和！'
          },
          {
            badge: '📊 步驟 2：彩虹乘積對全列舉',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px;">45 的所有正因數乘積對與總和：</div>
                <div style="display:flex; flex-direction:column; gap:10px; max-width:360px; margin:0 auto; font-size:1.1rem; font-weight:800;">
                  <div style="background:#e0f2fe; padding:10px; border-radius:10px;">
                    組合 1：1 × 45 ➔ a + b = 1 + 45 = <span style="color:#0369a1;">46</span> (選項A)
                  </div>
                  <div style="background:#e0f2fe; padding:10px; border-radius:10px;">
                    組合 2：3 × 15 ➔ a + b = 3 + 15 = <span style="color:#0369a1;">18</span> (選項C)
                  </div>
                  <div style="background:#e0f2fe; padding:10px; border-radius:10px;">
                    組合 3：5 × 9 ➔ a + b = 5 + 9 = <span style="color:#0369a1;">14</span> (選項D)
                  </div>
                </div>
              </div>
            `,
            speech: '第二步列舉組合：45等於1乘45，和是46；等於3乘15，和是18；等於5乘9，和是14。只有這三種可能！'
          },
          {
            badge: '🧮 步驟 3：比對選項找出不可能的值',
            html: `
              <div class="rule-box">
                <p>由上述展開，a + b 的所有可能值只有：<strong>46、18、14</strong></p>
                <p>檢視選項：</p>
                <ul>
                  <li>(A) 46（可能：1 + 45）</li>
                  <li>(B) 42（<strong>不可能！沒有任何一組乘積為 45 的因數和為 42</strong>）❌</li>
                  <li>(C) 18（可能：3 + 15）</li>
                  <li>(D) 14（可能：5 + 9）</li>
                </ul>
                <p style="font-weight:800; color:#dc2626; font-size:1.1rem;">故選 (B) 42！</p>
              </div>
            `,
            speech: '第三步比對選項：可行的總和只有46、18和14，選項B的42完全湊不出來，所以不可能的值就是42，選B！'
          },
          {
            badge: '💡 步驟 4：名師幾何意義延伸',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">📐 幾何幾何視角（長方形面積與周長）：</div>
                <p>這題在幾何應用題中，常包裝成：<strong>「面積為 45 平方公分的長方形，長寬均為整數，則其周長不可能是多少？」</strong></p>
                <p>周長 = 2 × (長 + 寬) = 2 × (a + b)。</p>
                <p>所以周長可能為：2×46=92、2×18=36、2×14=28。如果問周長不可能是多少，也是同樣的解題思維！</p>
              </div>
            `,
            speech: '名師幾何延伸：這題常常改編成幾何題，例如面積45的長方形周長不可能是多少。只要掌握因數分解，任何變形題都能輕鬆搞定！'
          }
        ]
      },
      {
        id: 5,
        title: '下列選項中表示的數，哪一個是質數？',
        source: '基Ⅱ 99',
        options: ['(A) 2 × 13', '(B) 1 × 12', '(C) 1 × 79', '(D) 7 × 13'],
        ans: 2,
        steps: [
          {
            badge: '🔍 步驟 1：回歸質數核心定義',
            html: `
              <div class="rule-box important">
                <div class="rule-title">質數定義（Prime）：</div>
                <p>在<strong>大於 1 的正整數</strong>中，正因數<strong>只有 1 和本身兩個數</strong>，沒有其他因數者稱為質數！</p>
                <p>若可以寫成「兩個都大於 1 的整數相乘」，那它必定是<strong>合數</strong>！</p>
              </div>
            `,
            speech: '第一步質數定義：質數大於1且因數只有1和本身。如果能寫成兩個大於1的整數相乘，它就一定是有其他因數的合數！'
          },
          {
            badge: '📊 步驟 2：四大選項逐一解構',
            html: `
              <div class="visual-canvas-card">
                <div style="display:flex; flex-direction:column; gap:8px; width:100%; max-width:440px; font-weight:800;">
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (A) 2 × 13 = 26 ➔ 因數有 1, 2, 13, 26（4個因數，合數 ❌）
                  </div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (B) 1 × 12 = 12 ➔ 因數有 1, 2, 3, 4, 6, 12（6個因數，合數 ❌）
                  </div>
                  <div style="background:#dcfce7; color:#15803d; border:2px solid #22c55e; padding:8px 12px; border-radius:8px; text-align:left; transform:scale(1.03);">
                    (C) 1 × 79 = 79 ➔ 79 是質數，因數只有 1 和 79（質數 ✅）
                  </div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (D) 7 × 13 = 91 ➔ 因數有 1, 7, 13, 91（4個因數，合數 ❌）
                  </div>
                </div>
              </div>
            `,
            speech: '第二步解構選項：A選項2乘13是26，有因數2和13；B選項12是合數；C選項79除了1和79沒有其他因數，是質數；D選項7乘13等於91，也是合數！'
          },
          {
            badge: '🧮 步驟 3：鎖定正確答案',
            html: `
              <div class="rule-box">
                <p>只有 (C) 選項的 <strong>79</strong> 是大於 1 且沒有其他因數的數。</p>
                <p style="font-size:1.15rem; font-weight:800; color:#15803d;">正確解答：選 (C) 1 × 79！</p>
              </div>
            `,
            speech: '第三步總結：四個選項中只有79是真正的質數，答案選C！'
          },
          {
            badge: '💡 步驟 4：名師揭露魔王陷阱數「91」',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">🚨 魔王級偽質數：91！</div>
                <p>會考歷史上最常騙倒全台灣考生的數字就是 <strong>91</strong>！</p>
                <p>因為 91 不是 2、不是 3（9+1=10）、不是 5 的倍數，看起來極度像質數！</p>
                <p>但請永遠背牢：<strong>91 = 7 × 13</strong>！它絕對是合數！本題 (D) 選項就是故意放 7 × 13 來混淆同學！</p>
              </div>
            `,
            speech: '名師特別提醒：本題D選項7乘13等於91，91是會考第一名的大魔王陷阱！看起來超像質數，但它其實是7和13的倍數，一定要牢牢背下來！'
          }
        ]
      },
      {
        id: 6,
        title: '設『a*b』代表大於a且小於b的質數個數。若 30*c = 2，則 c 可能為多少？',
        source: '基Ⅰ 94',
        options: ['(A) 38', '(B) 42', '(C) 46', '(D) 50'],
        ans: 0,
        steps: [
          {
            badge: '🔍 步驟 1：新定義運算符轉化',
            html: `
              <div class="rule-box important">
                <p>題目定義符號：『<span class="math-formula">a * b</span>』＝ <strong>大於 a 且小於 b 的「質數個數」</strong>！</p>
                <p>給定條件：<span class="math-formula">30 * c = 2</span></p>
                <p>👉 代表：<strong>在 30 到 c 之間，質數「恰好只有 2 個」</strong>！</p>
              </div>
            `,
            speech: '第一步理解符號：a星號b代表大於a小於b的質數個數。題目說30星號c等於2，代表大於30小於c的質數剛好只有2個！'
          },
          {
            badge: '📊 步驟 2：數線尺規質數順序列舉',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px;">列出大於 30 的連續質數數線：</div>
                <div style="display:flex; align-items:center; justify-content:center; gap:10px; font-size:1.1rem; font-weight:800; flex-wrap:wrap;">
                  <span style="color:#64748b;">(30)</span>
                  <span>➔</span>
                  <span style="background:#fef08a; border:2px solid #facc15; padding:6px 12px; border-radius:8px; color:#854d0e;">第 1 個: 31</span>
                  <span>➔</span>
                  <span style="background:#fef08a; border:2px solid #facc15; padding:6px 12px; border-radius:8px; color:#854d0e;">第 2 個: 37</span>
                  <span>➔</span>
                  <span style="background:#fee2e2; border:2px solid #f87171; padding:6px 12px; border-radius:8px; color:#991b1b;">第 3 個: 41</span>
                  <span>➔</span>
                  <span style="color:#94a3b8;">43</span>
                </div>
                <div style="margin-top:16px; font-weight:700; color:#dc2626;">
                  若只要「2 個質數」，則邊界 c 必須<strong>大於 37</strong>，且<strong>小於或等於 41</strong>！（37 < c ≤ 41）
                </div>
              </div>
            `,
            speech: '第二步畫數線：大於30的第一個質數是31，第二個是37，第三個是41。要剛好只有2個質數，c必須比37大，而且不能超過41！也就是c要在38到41之間！'
          },
          {
            badge: '🧮 步驟 3：比對四個選項範圍',
            html: `
              <div class="rule-box">
                <p>c 的合法範圍為：<span class="math-formula">37 < c ≤ 41</span></p>
                <ul>
                  <li>(A) 38：<strong>37 < 38 ≤ 41</strong>（完全在範圍內！此時質數只有 31, 37 共 2 個）✅</li>
                  <li>(B) 42：質數有 31, 37, 41 共 3 個（30 * 42 = 3 ❌）</li>
                  <li>(C) 46：質數有 31, 37, 41, 43 共 4 個 ❌</li>
                  <li>(D) 50：質數有 31, 37, 41, 43, 47 共 5 個 ❌</li>
                </ul>
                <p style="font-weight:800; color:#15803d; font-size:1.15rem;">故選 (A) 38！</p>
              </div>
            `,
            speech: '第三步比對選項：選項A的38介於37和41之間，質數只有31和37兩個，完全正確！若選B的42，就會把41包進去變成3個質數了。所以選A！'
          },
          {
            badge: '💡 步驟 4：名師端點不等式細節',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 會考頂標關鍵：端點 41 能不能等於？</div>
                <p>如果 c = 41，那麼「大於 30 且小於 41」的質數有幾個？</p>
                <p>答案是：<strong>小於 41 不包含 41！</strong>所以當 c = 41 時，裡面的質數依然只有 31 與 37 兩個！</p>
                <p>因此 c 的完整整數解有：<strong>38、39、40、41</strong> 都可以！題目選項給出 38，精準命中！</p>
              </div>
            `,
            speech: '名師端點提醒：請特別注意，題目說小於c，所以如果c等於41，是不包含41本身的，因此c等於41也成立喔！完整答案是38到41都可以！'
          }
        ]
      },
      {
        id: 7,
        title: '下列何者可表示成兩個質數的乘積？',
        source: '會考 109',
        options: ['(A) 81', '(B) 82', '(C) 83', '(D) 84'],
        ans: 1,
        steps: [
          {
            badge: '🔍 步驟 1：題意分析（質數乘積形式）',
            html: `
              <div class="rule-box important">
                <p>目標：尋找可以寫成 <span class="math-formula">p × q</span> 的數，其中 <strong>p、q 必須都是質數</strong>！</p>
                <p>解題策略：對四個選項進行<strong>「質因數分解」</strong>，觀察分解後的質因數個數！</p>
              </div>
            `,
            speech: '第一步審題：題目要找可以寫成兩個質數相乘的數。我們對每個選項做質因數分解，看看哪一個剛好是兩個質數連乘！'
          },
          {
            badge: '📊 步驟 2：四選項質因數分解全展開',
            html: `
              <div class="visual-canvas-card">
                <div style="display:flex; flex-direction:column; gap:10px; width:100%; max-width:440px; font-weight:800;">
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (A) 81 = 3 × 3 × 3 × 3 = 3⁴ ➔ 是 4 個質數的乘積 ❌
                  </div>
                  <div style="background:#dcfce7; color:#15803d; border:2px solid #22c55e; padding:8px 12px; border-radius:8px; text-align:left; transform:scale(1.03);">
                    (B) 82 = 2 × 41 ➔ 2 是質數、41 也是質數！恰好 2 個質數相乘 ✅
                  </div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (C) 83 本身就是質數（只有 1 個質數，或寫成 1×83，但 1 不是質數 ❌）
                  </div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px 12px; border-radius:8px; text-align:left;">
                    (D) 84 = 2² × 3 × 7 = 2 × 2 × 3 × 7 ➔ 是 4 個質數的乘積 ❌
                  </div>
                </div>
              </div>
            `,
            speech: '第二步質因數分解：81是4個3相乘；82等於2乘41，2和41都是質數，剛好兩個質數相乘；83本身是質數；84是4個質數相乘。'
          },
          {
            badge: '🧮 步驟 3：結論定錨',
            html: `
              <div class="rule-box">
                <p>82 分解為 <strong>2 × 41</strong>：</p>
                <ul>
                  <li>2 是偶數質數。</li>
                  <li>41 是 100 以內的 25 個質數之一。</li>
                </ul>
                <p style="font-weight:800; color:#15803d; font-size:1.15rem;">完全符合題意！答案選 (B)！</p>
              </div>
            `,
            speech: '第三步總結：82等於2乘41，完美符合兩個質數相乘的要求，正確答案選B！'
          },
          {
            badge: '💡 步驟 4：名師避坑指南（81 與 83 迷思）',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">⚠️ 兩大高頻迷思：</div>
                <p>1. <strong>誤把 81 = 9 × 9 當作答案</strong>：9 是合數（9 = 3 × 3），不是質數！不能當作兩個質數相乘！</p>
                <p>2. <strong>誤把 83 = 1 × 83 當作答案</strong>：<strong>數字「1」既不是質數也不是合數</strong>！所以 1 × 83 絕對不是兩個質數的乘積！</p>
              </div>
            `,
            speech: '名師避坑警示：很多人會誤選81，以為9乘9是兩個數；但9不是質數！還有人誤選83，以為1乘83；但1根本不是質數！這兩個陷阱千萬不要踩！'
          }
        ]
      },
      {
        id: 8,
        title: '小華生日月份與日期分別寫成兩質數和，四質數乘積密碼為 2030，求出生月份？',
        source: '基Ⅱ 94',
        options: ['(A) 5 月', '(B) 7 月', '(C) 9 月', '(D) 12 月'],
        ans: 3,
        steps: [
          {
            badge: '🔍 步驟 1：逆向工程拆解 2030',
            html: `
              <div class="rule-box important">
                <p>密碼是<strong>「四個質數的連乘積」</strong>，且密碼等於 2030！</p>
                <p>解密第一步：先將 2030 進行短除法質因數分解！</p>
                <ul>
                  <li>2030 ÷ 2 = 1015</li>
                  <li>1015 ÷ 5 = 203</li>
                  <li>203 ÷ 7 = 29（29 為質數，分解完畢！）</li>
                </ul>
                <p style="font-weight:800; color:#0369a1; font-size:1.1rem;">
                  👉 2030 的質因數分解：<span class="math-formula">2 × 5 × 7 × 29</span>！這四個質數必定是 <strong>2, 5, 7, 29</strong>！
                </p>
              </div>
            `,
            speech: '第一步質因數分解：密碼2030是四個質數相乘，我們先對2030做質因數分解，得到2乘以5乘以7乘以29！這四個質數就是2、5、7、29！'
          },
          {
            badge: '📊 步驟 2：生活常識配對（月份 ≤ 12，日期 ≤ 31）',
            html: `
              <div class="visual-canvas-card">
                <div style="font-weight:800; color:#0369a1; margin-bottom:12px;">四質數分組配對檢驗（兩數和為月份，另兩數和為日期）：</div>
                <div style="display:flex; flex-direction:column; gap:8px; width:100%; max-width:460px; font-weight:800; font-size:0.95rem;">
                  <div style="background:#fee2e2; color:#991b1b; padding:8px; border-radius:8px;">
                    試探 1：若月份為 2 + 5 = 7 月 ➔ 日期為 7 + 29 = 36 日（一年沒有 36 日！❌）
                  </div>
                  <div style="background:#fee2e2; color:#991b1b; padding:8px; border-radius:8px;">
                    試探 2：若月份為 2 + 7 = 9 月 ➔ 日期為 5 + 29 = 34 日（一年沒有 34 日！❌）
                  </div>
                  <div style="background:#dcfce7; color:#15803d; border:2px solid #22c55e; padding:10px; border-radius:8px; transform:scale(1.03);">
                    ⭐ 試探 3：若月份為 5 + 7 = 12 月 ➔ 日期為 2 + 29 = 31 日！（12 月 31 日跨年夜，真實存在！✅）
                  </div>
                </div>
              </div>
            `,
            speech: '第二步常識分組：一年最多12個月，一個月最多31天。29那麼大，一定要配最小的2，變成2加29等於31日！剩下的5和7相加等於12月！正好是12月31日！'
          },
          {
            badge: '🧮 步驟 3：鎖定出生月份',
            html: `
              <div class="rule-box">
                <p>驗證：</p>
                <ul>
                  <li>出生月份：<strong>5 + 7 = 12 月</strong>（5 與 7 均為質數）</li>
                  <li>出生日期：<strong>2 + 29 = 31 日</strong>（2 與 29 均為質數）</li>
                  <li>四數相乘：5 × 7 × 2 × 29 = 2030（完全符合密碼！）</li>
                </ul>
                <p>題目問小華出生在「幾月份」？答：<strong>12 月份</strong>！選 (D)！</p>
              </div>
            `,
            speech: '第三步鎖定答案：月份是5加7等於12月，日期是2加29等於31日，所以小華出生在12月份，選D！'
          },
          {
            badge: '💡 步驟 4：名師密碼學邏輯推演技巧',
            html: `
              <div class="rule-box trap">
                <div class="rule-title">🔐 會考情境素養題破解核心：</div>
                <p>這類題型屬於典型的<strong>「條件約束問題」</strong>：</p>
                <p>1. 看到 29 這個大質數，如果放到月份，29 + 任何質數都遠大於 12，所以 29 絕對是<strong>日期的成分</strong>！</p>
                <p>2. 一個月最多 31 天，29 只能加上 2 才能得到 31，加其他質數（如 5 或 7）都會超過 31 天！</p>
                <p>因此只要抓住「29 只能加 2」這個突破口，10 秒鐘就能完全破解！</p>
              </div>
            `,
            speech: '名師素養破解秘訣：解這題的關鍵是29！29太大了不能當月份，只能當日期；而且一個月最多31天，29只能配最小的2！剩下5加7就一定是12月，思路清晰就能快速破解！'
          }
        ]
      }
    ];
