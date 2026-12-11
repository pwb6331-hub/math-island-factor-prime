/* 因倍密碼島：互動邏輯模組（由 index.html 拆出；移除已被後段同名函式覆蓋的第一個 switchMapMode） */
function showView(viewId) {
      document.querySelectorAll('.view-container').forEach(el => el.classList.remove('active'));
      const target = document.getElementById(viewId);
      if (target) target.classList.add('active');

      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(viewId)) {
          btn.classList.add('active');
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 更新頂部數據與動物生態
    function updateStatsUI() {
      document.getElementById('total-stars').textContent = STATE.stars;
      document.getElementById('total-hearts').textContent = STATE.hearts;
      document.getElementById('total-animals').textContent = STATE.animals.length;

      document.getElementById('stars-island-1').textContent = STATE.islandStars['island-1'];
      document.getElementById('stars-island-2').textContent = STATE.islandStars['island-2'];
      document.getElementById('stars-island-3').textContent = STATE.islandStars['island-3'];
      document.getElementById('stars-lab-sieve').textContent = STATE.islandStars['lab-sieve'];
      document.getElementById('stars-lab-factor').textContent = STATE.islandStars['lab-factor'];
      document.getElementById('stars-boat').textContent = STATE.islandStars['boat'];

      document.getElementById('mistake-count').textContent = STATE.mistakes.length;

      // 檢查解鎖小動物
      ANIMAL_ROSTER.forEach(animal => {
        if (STATE.stars >= animal.reqStars && !STATE.animals.includes(animal.id)) {
          STATE.animals.push(animal.id);
          triggerUnlockModal(animal);
        }
      });

      // 更新島嶼動物 badge
      const a1 = ANIMAL_ROSTER.find(a => STATE.animals.includes(a.id) && a.island === 'island-1');
      if (a1) document.getElementById('animal-island-1').textContent = `${a1.icon} ${a1.name}`;

      const a2 = ANIMAL_ROSTER.find(a => STATE.animals.includes(a.id) && a.island === 'island-2');
      if (a2) document.getElementById('animal-island-2').textContent = `${a2.icon} ${a2.name}`;

      const a3 = ANIMAL_ROSTER.find(a => STATE.animals.includes(a.id) && a.island === 'island-3');
      if (a3) document.getElementById('animal-island-3').textContent = `${a3.icon} ${a3.name}`;

      // 更新生態島民陳列
      const habitat = document.getElementById('habitat-display');
      habitat.innerHTML = '';
      ANIMAL_ROSTER.forEach(animal => {
        const isUnlocked = STATE.animals.includes(animal.id);
        const slot = document.createElement('div');
        slot.className = `animal-slot ${isUnlocked ? '' : 'locked'}`;
        slot.innerHTML = `<span>${animal.icon}</span> <span>${animal.name} (${animal.reqStars}⭐)</span>`;
        habitat.appendChild(slot);
      });

      // 金旗檢查
      if (STATE.stars >= 25) {
        document.getElementById('gold-flag-icon').textContent = '🚩✨';
        document.getElementById('gold-flag-icon').classList.add('flag-raised');
        document.getElementById('gold-flag-title').textContent = '🏆 榮耀金旗已巍峨升起！';
        document.getElementById('gold-flag-desc').textContent = '恭喜你已完全征服因數、倍數與質數的深邃海洋，成為密碼大師！';
      }
    }

    // 觸發解鎖 Modal
    function triggerUnlockModal(animal) {
      showModal('🎉 生態島民加入！', `恭喜你集滿 ${animal.reqStars} 顆星！\n【${animal.icon} ${animal.name}】已歡欣進駐因倍群島！`, '🐾');
    }

    // 提示彈窗
    function showModal(title, message, icon = '🏆') {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerText = message;
      document.getElementById('modal-icon').textContent = icon;
      document.getElementById('custom-modal').classList.add('active');
    }

    function closeModal() {
      document.getElementById('custom-modal').classList.remove('active');
    }

    // 語音朗讀支援 (Web Speech API)
    function speakText(text) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-TW';
        utterance.rate = 1.02; // 自然親切 YouTuber 口吻速度
        utterance.pitch = 1.08; // 台北年輕女性清脆甜美語調

        // 優先挑選台灣繁體中文女聲
        const voices = window.speechSynthesis.getVoices();
        const twVoice = voices.find(v => v.lang.includes('TW') || v.lang.includes('zh-TW') || v.name.includes('HsiaoChen') || v.name.includes('Hanhan') || v.name.includes('Yating') || v.name.includes('Mei-Jia'));
        if (twVoice) utterance.voice = twVoice;

        window.speechSynthesis.speak(utterance);
      } else {
        alert('您的瀏覽器不支援 Web 語音合成。');
      }
    }

    // 限時模式切換
    function toggleTimerMode() {
      STATE.timerMode = !STATE.timerMode;
      const btn = document.getElementById('timer-toggle-btn');
      btn.textContent = STATE.timerMode ? '⏱️ 限時: 開 (30秒)' : '⏱️ 限時: 關';
      btn.style.color = STATE.timerMode ? '#dc2626' : '#1e293b';
      showModal('⏱️ 計時模式設定', STATE.timerMode ? '限時挑戰已開啟！作答每題將有 30 秒刺激倒數！' : '限時挑戰已關閉，可以從容思考囉！', '⏱️');
    }

    // 重置所有進度
    function resetAllProgress() {
      if (confirm('確定要重新開始因倍密碼島的所有進度嗎？')) {
        STATE.stars = 0;
        STATE.hearts = 3;
        STATE.animals = [];
        STATE.mistakes = [];
        for (let k in STATE.islandStars) STATE.islandStars[k] = 0;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
        initMatchGame();
        renderBoatQuestion();
        renderMistakesUI();
        showModal('🔄 進度已重置', '一切回歸平靜海面，準備迎接全新探索！', '🌊');
      }
    }

    /* =====================================================================
       4. 渲染各章節小試身手測驗
       ===================================================================== */
    function renderQuizList(quizData, containerId, islandKey) {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = '';

      quizData.forEach((q, idx) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.id = `card-${q.id}`;

        let optionsHtml = '';
        q.options.forEach((opt, oIdx) => {
          optionsHtml += `
            <button class="option-btn" onclick="checkIslandAnswer('${q.id}', ${oIdx}, ${q.answer}, '${islandKey}', '${q.title}')">
              <span class="option-key">${['A','B','C','D'][oIdx]}</span>
              <span>${opt.substring(3)}</span>
            </button>
          `;
        });

        card.innerHTML = `
          <div class="quiz-meta">
            <span class="quiz-number">第 ${idx + 1} 題</span>
            <button class="btn-speak" onclick="speakText('${q.title}')">🔊 朗讀題目</button>
          </div>
          <div class="quiz-question">${q.title}</div>
          <div class="quiz-options grid-2">${optionsHtml}</div>
          <div class="quiz-explanation" id="exp-${q.id}">${q.exp}</div>
        `;
        container.appendChild(card);
      });
    }

    // 檢查章節測驗答案
    function checkIslandAnswer(qId, selectedIdx, correctIdx, islandKey, qTitle) {
      const card = document.getElementById(`card-${qId}`);
      const buttons = card.querySelectorAll('.option-btn');
      const exp = document.getElementById(`exp-${qId}`);

      buttons.forEach(btn => btn.disabled = true);

      if (selectedIdx === correctIdx) {
        buttons[selectedIdx].classList.add('correct');
        STATE.stars += 1;
        STATE.islandStars[islandKey] += 1;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
      } else {
        buttons[selectedIdx].classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
        // 記錄到錯題本
        if (!STATE.mistakes.find(m => m.id === qId)) {
          STATE.mistakes.push({ id: qId, title: qTitle, answer: correctIdx, exp: exp.innerText });
          renderMistakesUI();
        }
      }
      exp.classList.add('show');
    }

    /* =====================================================================
       5. 實驗島 A：埃拉托斯特尼質數篩法 (Sieve of Eratosthenes)
       ===================================================================== */
    function initSieveBoard() {
      const board = document.getElementById('sieve-board');
      board.innerHTML = '';
      for (let i = 1; i <= 100; i++) {
        const cell = document.createElement('div');
        cell.className = 'sieve-cell';
        cell.id = `sieve-${i}`;
        cell.textContent = i;
        board.appendChild(cell);
      }
    }

    function stepSieve(step) {
      const status = document.getElementById('sieve-status');

      if (step === 1) {
        const c1 = document.getElementById('sieve-1');
        c1.classList.add('special-one');
        c1.title = '1 既非質數也非合數';
        document.getElementById('btn-sieve-1').disabled = true;
        document.getElementById('btn-sieve-2').disabled = false;
        status.innerHTML = '✨ 已標記 1（非質非合）。接下來：保留質數 2，篩除 2 的所有偶數倍數！';
      } else if (step === 2) {
        document.getElementById('sieve-2').classList.add('prime');
        for (let i = 4; i <= 100; i += 2) {
          document.getElementById(`sieve-${i}`).classList.add('composite-2');
        }
        document.getElementById('btn-sieve-2').disabled = true;
        document.getElementById('btn-sieve-3').disabled = false;
        status.innerHTML = '✨ 保留 2（唯一偶數質數），已篩掉所有 2 的倍數！接下來篩 3 的倍數！';
      } else if (step === 3) {
        document.getElementById('sieve-3').classList.add('prime');
        for (let i = 6; i <= 100; i += 3) {
          document.getElementById(`sieve-${i}`).classList.add('composite-3');
        }
        document.getElementById('btn-sieve-3').disabled = true;
        document.getElementById('btn-sieve-5').disabled = false;
        status.innerHTML = '✨ 保留 3，篩掉 3 的倍數！接下來篩 5 的倍數！';
      } else if (step === 5) {
        document.getElementById('sieve-5').classList.add('prime');
        for (let i = 10; i <= 100; i += 5) {
          document.getElementById(`sieve-${i}`).classList.add('composite-5');
        }
        document.getElementById('btn-sieve-5').disabled = true;
        document.getElementById('btn-sieve-7').disabled = false;
        status.innerHTML = '✨ 保留 5，篩掉 5 的倍數！接下來篩 7 的倍數（關鍵魔王 49, 77, 91）！';
      } else if (step === 7) {
        document.getElementById('sieve-7').classList.add('prime');
        for (let i = 14; i <= 100; i += 7) {
          document.getElementById(`sieve-${i}`).classList.add('composite-7');
        }
        document.getElementById('btn-sieve-7').disabled = true;

        // 因為 √100 = 10，小於 10 的質數 2,3,5,7 篩完後，剩下的未被劃掉者必為質數！
        for (let i = 8; i <= 100; i++) {
          const el = document.getElementById(`sieve-${i}`);
          if (!el.className.includes('composite')) {
            el.classList.add('prime');
          }
        }

        status.innerHTML = '🎉 篩法大功告成！金色格子即為 100 以內的 25 個質數！獲得 2 顆星！';
        STATE.stars += 2;
        STATE.islandStars['lab-sieve'] += 2;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
        showModal('🌟 質數篩法解鎖成功！', '因為 √100 = 10，檢查完 2, 3, 5, 7 之後，剩餘未被劃掉的數全都是質數！你太棒了！', '🏛️');
      }
    }

    function resetSieve() {
      initSieveBoard();
      document.getElementById('btn-sieve-1').disabled = false;
      document.getElementById('btn-sieve-2').disabled = true;
      document.getElementById('btn-sieve-3').disabled = true;
      document.getElementById('btn-sieve-5').disabled = true;
      document.getElementById('btn-sieve-7').disabled = true;
      document.getElementById('sieve-status').innerHTML = '👉 請點擊「劃掉 1」開始體驗篩法！';
    }

    /* =====================================================================
       6. 實驗島 B：彩虹因數與短除法模擬器
       ===================================================================== */
    function generateRainbowFactors() {
      const n = parseInt(document.getElementById('rainbow-input').value) || 24;
      const factors = [];
      const pairs = [];

      for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
          factors.push(i);
          pairs.push([i, n / i]);
          if (i !== n / i) {
            factors.push(n / i);
          }
        }
      }
      factors.sort((a, b) => a - b);

      // 渲染泡泡
      const pillZone = document.getElementById('factor-pill-zone');
      pillZone.innerHTML = '';
      factors.forEach(f => {
        const span = document.createElement('span');
        span.className = 'factor-bubble';
        span.textContent = f;
        pillZone.appendChild(span);
      });

      document.getElementById('rainbow-pairs').innerHTML = `
        正整數 <strong>${n}</strong> 共有 <strong>${factors.length}</strong> 個正因數！
        （乘積配對：${pairs.map(p => `${p[0]} × ${p[1]}`).join(' , ')}）
      `;

      // 繪製 Canvas 彩虹連線
      drawRainbowCanvas(factors, pairs);
    }

    function drawRainbowCanvas(factors, pairs) {
      const canvas = document.getElementById('rainbowCanvas');
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const count = factors.length;
      if (count === 0) return;

      const padding = 40;
      const step = (canvas.width - padding * 2) / Math.max(1, count - 1);
      const yBase = canvas.height - 25;

      // 繪製節點位置
      const coords = {};
      factors.forEach((f, idx) => {
        const x = padding + idx * step;
        coords[f] = x;
        // 繪製底線圓點
        ctx.beginPath();
        ctx.arc(x, yBase, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#0284c7';
        ctx.fill();

        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f, x, yBase + 20);
      });

      // 繪製彩虹拱橋連線
      const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#6366f1', '#a855f7'];
      pairs.forEach((p, idx) => {
        const x1 = coords[p[0]];
        const x2 = coords[p[1]];
        const color = colors[idx % colors.length];

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        const radius = Math.abs(x2 - x1) / 2;
        const midX = (x1 + x2) / 2;
        // 拱橋弧線
        ctx.arc(midX, yBase, radius, Math.PI, 0, false);
        ctx.stroke();
      });
    }

    // 短除法狀態
    let currentLadderVal = 180;
    let ladderDivisors = [];
    let ladderQuotients = [180];

    function initLadderMachine() {
      currentLadderVal = parseInt(document.getElementById('ladder-input').value) || 180;
      ladderDivisors = [];
      ladderQuotients = [currentLadderVal];
      document.getElementById('ladder-result').innerHTML = '';
      renderLadder();
    }

    function divideLadder(prime) {
      if (currentLadderVal <= 1) return;
      if (currentLadderVal % prime !== 0) {
        alert(`❌ ${currentLadderVal} 不能被質數 ${prime} 整除喔！請選擇其他質因數。`);
        return;
      }

      ladderDivisors.push(prime);
      currentLadderVal = currentLadderVal / prime;
      ladderQuotients.push(currentLadderVal);
      renderLadder();

      // 判斷是否已經除到質數
      if (isPrime(currentLadderVal)) {
        ladderDivisors.push(currentLadderVal);
        const formula = formatPrimeFactorization(ladderDivisors);
        document.getElementById('ladder-result').innerHTML = `
          🎉 分解完成！最後商 ${currentLadderVal} 已是質數！<br>
          標準分解式：<strong>${document.getElementById('ladder-input').value} = ${formula}</strong>
        `;
        STATE.stars += 2;
        STATE.islandStars['lab-factor'] += 2;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
      }
    }

    function isPrime(n) {
      if (n <= 1) return false;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
      }
      return true;
    }

    function formatPrimeFactorization(factors) {
      const counts = {};
      factors.forEach(f => counts[f] = (counts[f] || 0) + 1);
      const keys = Object.keys(counts).map(Number).sort((a,b)=>a-b);
      return keys.map(k => counts[k] > 1 ? `${k}<sup>${counts[k]}</sup>` : `${k}`).join(' × ');
    }

    function renderLadder() {
      const board = document.getElementById('ladder-board');
      board.innerHTML = '';

      for (let i = 0; i < ladderDivisors.length; i++) {
        const step = document.createElement('div');
        step.className = 'ladder-step';
        step.innerHTML = `
          <div class="ladder-divisor">${ladderDivisors[i]}</div>
          <div class="ladder-bracket">${ladderQuotients[i]}</div>
        `;
        board.appendChild(step);
      }

      if (currentLadderVal > 1 && !isPrime(currentLadderVal)) {
        const last = document.createElement('div');
        last.className = 'ladder-step';
        last.innerHTML = `
          <div class="ladder-divisor">?</div>
          <div class="ladder-bracket" style="border:none; color:#0284c7;">${currentLadderVal}</div>
        `;
        board.appendChild(last);
      } else if (isPrime(currentLadderVal)) {
        const finalStep = document.createElement('div');
        finalStep.className = 'ladder-step';
        finalStep.innerHTML = `
          <div class="ladder-last-quotient">${currentLadderVal} (質數結束)</div>
        `;
        board.appendChild(finalStep);
      }
    }

    /* =====================================================================
       7. 會考小船試煉航道 (27 題模式)
       ===================================================================== */
    function renderBoatQuestion() {
      const q = BOAT_EXAM_QUESTIONS[STATE.boatIndex];
      const card = document.getElementById('boat-question-card');
      document.getElementById('boat-current-index').textContent = STATE.boatIndex + 1;

      // 更新愛心
      let heartsStr = '';
      for (let i = 0; i < STATE.hearts; i++) heartsStr += '❤️';
      document.getElementById('boat-hearts-display').textContent = heartsStr || '💀 已竭盡';

      let optionsHtml = '';
      q.options.forEach((opt, idx) => {
        optionsHtml += `
          <button class="option-btn" onclick="checkBoatAnswer(${idx}, ${q.ans})">
            <span class="option-key">${['A','B','C','D'][idx]}</span>
            <span>${opt.substring(3)}</span>
          </button>
        `;
      });

      card.innerHTML = `
        <div class="quiz-card" style="margin-bottom:0;">
          <div class="quiz-meta">
            <span class="quiz-number">會考試煉 第 ${STATE.boatIndex + 1} 題</span>
            <button class="btn-speak" onclick="speakText('${q.q}')">🔊 朗讀題目</button>
          </div>
          <div class="quiz-question">${q.q}</div>
          <div class="quiz-options grid-2">${optionsHtml}</div>
          <div class="quiz-explanation" id="boat-exp">${q.exp}</div>
        </div>
      `;
    }

    function checkBoatAnswer(selectedIdx, correctIdx) {
      const q = BOAT_EXAM_QUESTIONS[STATE.boatIndex];
      const card = document.getElementById('boat-question-card');
      const buttons = card.querySelectorAll('.option-btn');
      const exp = document.getElementById('boat-exp');

      buttons.forEach(btn => btn.disabled = true);

      if (selectedIdx === correctIdx) {
        buttons[selectedIdx].classList.add('correct');
        STATE.stars += 1;
        STATE.islandStars['boat'] += 1;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
      } else {
        buttons[selectedIdx].classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
        STATE.hearts = Math.max(0, STATE.hearts - 1);
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);

        // 收集至錯題本
        if (!STATE.mistakes.find(m => m.id === `boat_${STATE.boatIndex}`)) {
          STATE.mistakes.push({ id: `boat_${STATE.boatIndex}`, title: q.q, answer: correctIdx, exp: q.exp });
          renderMistakesUI();
        }

        if (STATE.hearts <= 0) {
          showModal('💔 愛心歸零！小船暫時拋錨', '別灰心！可以前往「錯題複習島」重新修復知識引擎，隨時重新起航！', '⛵');
        }
      }
      exp.classList.add('show');
    }

    function nextBoatQuestion() {
      if (STATE.boatIndex < BOAT_EXAM_QUESTIONS.length - 1) {
        STATE.boatIndex++;
        renderBoatQuestion();
      } else {
        showModal('🎉 恭喜完成 27 題會考試煉！', '你已橫渡整條會考航道，因倍數與質數的精華已全數融會貫通！', '🏆');
      }
    }

    function prevBoatQuestion() {
      if (STATE.boatIndex > 0) {
        STATE.boatIndex--;
        renderBoatQuestion();
      }
    }

    /* =====================================================================
       8. 名詞配對卡牌挑戰
       ===================================================================== */
    let selectedLeftMatch = null;
    let selectedRightMatch = null;

    function initMatchGame() {
      const colLeft = document.getElementById('match-col-left');
      const colRight = document.getElementById('match-col-right');
      colLeft.innerHTML = '';
      colRight.innerHTML = '';

      selectedLeftMatch = null;
      selectedRightMatch = null;

      const leftData = [...MATCH_DATA].sort(() => Math.random() - 0.5);
      const rightData = [...MATCH_DATA].sort(() => Math.random() - 0.5);

      leftData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'match-card';
        card.id = `match-left-${item.id}`;
        card.textContent = item.term;
        card.onclick = () => selectLeft(item.id);
        colLeft.appendChild(card);
      });

      rightData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'match-card';
        card.id = `match-right-${item.id}`;
        card.textContent = item.desc;
        card.onclick = () => selectRight(item.id);
        colRight.appendChild(card);
      });
    }

    function selectLeft(id) {
      if (document.getElementById(`match-left-${id}`).classList.contains('matched')) return;
      document.querySelectorAll('#match-col-left .match-card').forEach(c => c.classList.remove('selected'));
      document.getElementById(`match-left-${id}`).classList.add('selected');
      selectedLeftMatch = id;
      checkMatchPair();
    }

    function selectRight(id) {
      if (document.getElementById(`match-right-${id}`).classList.contains('matched')) return;
      document.querySelectorAll('#match-col-right .match-card').forEach(c => c.classList.remove('selected'));
      document.getElementById(`match-right-${id}`).classList.add('selected');
      selectedRightMatch = id;
      checkMatchPair();
    }

    function checkMatchPair() {
      if (selectedLeftMatch && selectedRightMatch) {
        if (selectedLeftMatch === selectedRightMatch) {
          const lCard = document.getElementById(`match-left-${selectedLeftMatch}`);
          const rCard = document.getElementById(`match-right-${selectedRightMatch}`);
          lCard.classList.remove('selected');
          rCard.classList.remove('selected');
          lCard.classList.add('matched');
          rCard.classList.add('matched');
          lCard.textContent = `✅ ${lCard.textContent}`;
          rCard.textContent = `✅ ${rCard.textContent}`;
          selectedLeftMatch = null;
          selectedRightMatch = null;

          // 檢查是否全數配對完成
          const remaining = document.querySelectorAll('#match-col-left .match-card:not(.matched)').length;
          if (remaining === 0) {
            STATE.stars += 3;
            updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
            showModal('🎉 名詞配對全數通關！', '核心觀念已經牢牢鎖定在你的大腦中！獲得 3 顆榮耀之星！', '🧩');
          }
        } else {
          setTimeout(() => {
            const lCard = document.getElementById(`match-left-${selectedLeftMatch}`);
            const rCard = document.getElementById(`match-right-${selectedRightMatch}`);
            if (lCard) lCard.classList.remove('selected');
            if (rCard) rCard.classList.remove('selected');
            selectedLeftMatch = null;
            selectedRightMatch = null;
          }, 400);
        }
      }
    }

    /* =====================================================================
       9. 錯題複習島 (Mistake Island)
       ===================================================================== */
    function renderMistakesUI() {
      const container = document.getElementById('mistakes-container');
      if (STATE.mistakes.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding:40px; color:#16a34a; font-weight:700;">
            🎉 太棒了！目前錯題本空空如也，全部概念都掌握精準！
          </div>
        `;
        return;
      }

      container.innerHTML = '';
      STATE.mistakes.forEach((m, idx) => {
        const item = document.createElement('div');
        item.className = 'quiz-card';
        item.innerHTML = `
          <div class="quiz-meta">
            <span class="quiz-number" style="background:#fee2e2; color:#b91c1c;">錯題 #${idx + 1}</span>
            <button class="btn-step" style="padding:4px 10px; font-size:0.8rem; background:#16a34a;" onclick="resolveMistake('${m.id}')">我已弄懂，移出錯題島 ✅</button>
          </div>
          <div class="quiz-question">${m.title}</div>
          <div class="quiz-explanation show" style="margin-top:8px;">${m.exp}</div>
        `;
        container.appendChild(item);
      });
    }

    function resolveMistake(id) {
      STATE.mistakes = STATE.mistakes.filter(m => m.id !== id);
      renderMistakesUI();
      updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
    }

    // 點擊檢視金旗
    function celebrateAchievement() {
      if (STATE.stars >= 25) {
        showModal('🏆 密碼大師終極榮耀', '中央神廟金旗烈烈飄揚！你已集滿 25 顆以上星星，因數倍數質數的每道密碼皆已被你攻克！', '🚩✨');
      } else {
        showModal('🚩 金旗正在召喚你！', `目前你擁有 ${STATE.stars} 顆星！還需 ${25 - STATE.stars} 顆星即可讓金旗徹底升起！繼續加油！`, '🧭');
      }
    }

    /* =====================================================================
       10. 初始化啟動 (Window Onload)
       ===================================================================== */
    
    /* =====================================================================
       3D 微縮地圖互動邏輯 (Diorama Map Interaction Controller)
       ===================================================================== */

let currentPinTargetView = 'view-island-1';
    let currentPinTargetUnit = null;

        function openPinDrawer(pinKey) {
      const data = PIN_INFO_DATA[pinKey];
      if (!data) return;

      document.querySelectorAll('.diorama-pin').forEach(p => p.classList.remove('active'));
      event.currentTarget.classList.add('active');

      document.getElementById('drawer-title').textContent = data.title;
      document.getElementById('drawer-desc').textContent = data.desc;
      currentPinTargetView = data.viewId;
      currentPinTargetUnit = data.unit || null;
      currentPinTargetQ = (data.q ? data.q - 1 : 0);

      const drawer = document.getElementById('pin-popup-drawer');
      drawer.classList.add('show');
    }

    function closePinDrawer() {
      document.getElementById('pin-popup-drawer').classList.remove('show');
      document.querySelectorAll('.diorama-pin').forEach(p => p.classList.remove('active'));
    }

        function goToIslandFromPin() {
      closePinDrawer();
      showView(currentPinTargetView);
      if (currentPinTargetUnit) {
        switchDiagramPavilion(currentPinTargetUnit, currentPinTargetQ || 0);
      }
    }

let currentDiagramUnit = 'gcd'; // 預設展館為 2-2 最大公因數經典展館
    let currentDiagramQIndex = 0;
    let currentDiagramSlideStep = 0;

    function getActiveDiagramDataset() {
      if (currentDiagramUnit === 'gcd') return DIAGRAM_QUESTIONS_GCD;
      if (currentDiagramUnit === 'lcm') return DIAGRAM_QUESTIONS_LCM;
      if (currentDiagramUnit === 'exam22') return DIAGRAM_QUESTIONS_EXAM22;
      return DIAGRAM_QUESTIONS_DATA;
    }

    /* 一鍵切換經典展館 (GCD / LCM / CH2) */
    function switchDiagramPavilion(unitKey, qIdx = 0) {
      currentDiagramUnit = unitKey;
      currentDiagramQIndex = qIdx;
      currentDiagramSlideStep = 0;

      // 更新展館按鈕狀態
      const btnGcd = document.getElementById('btn-pavilion-gcd');
      const btnLcm = document.getElementById('btn-pavilion-lcm');
      const btnExam22 = document.getElementById('btn-pavilion-exam22');
      const btnCh2 = document.getElementById('btn-pavilion-ch2');
      if (btnGcd) btnGcd.classList.toggle('active', unitKey === 'gcd');
      if (btnLcm) btnLcm.classList.toggle('active', unitKey === 'lcm');
      if (btnExam22) btnExam22.classList.toggle('active', unitKey === 'exam22');
      if (btnCh2) btnCh2.classList.toggle('active', unitKey === 'ch2');

      // 更新頂部導航鈕狀態
      const navGcd = document.getElementById('nav-btn-gcd');
      const navLcm = document.getElementById('nav-btn-lcm');
      const navExam22 = document.getElementById('nav-btn-exam22');
      if (navGcd) navGcd.classList.toggle('active', unitKey === 'gcd');
      if (navLcm) navLcm.classList.toggle('active', unitKey === 'lcm');
      if (navExam22) navExam22.classList.toggle('active', unitKey === 'exam22');

      // 更新展館視覺 Banner (NONOBALANA Style)
      updatePavilionHero(unitKey);

      // 重新初始化題號導覽與第一步簡報
      initDiagramIsland();

      // 更新 URL Hash
      const q = getActiveDiagramDataset()[currentDiagramQIndex];
      if (history.replaceState) {
        history.replaceState(null, null, `#unit=${unitKey}&q=${q ? q.id : 1}&step=0`);
      }
    }

    function showPavilionDirect(unitKey) {
      showView('view-diagram-island');
      switchDiagramPavilion(unitKey, 0);
    }

    function updatePavilionHero(unitKey) {
      const img = document.getElementById('pavilion-hero-img');
      const title = document.getElementById('pavilion-hero-title');
      const desc = document.getElementById('pavilion-hero-desc');
      const tags = document.getElementById('pavilion-hero-tags');

      if (!img || !title || !desc || !tags) return;

      if (unitKey === 'gcd') {
        img.src = 'images/gcd_pavilion_hero.png';
        img.alt = '最大公因數展館 3D 浮島';
        title.textContent = '🧩 最大公因數經典展館 (Greatest Common Divisor)';
        desc.textContent = '掌握公因數彩虹篩選法、相異質數必互質、標準分解式取共同質因數最小次方、長方形切割正方形幾何模型！5 道核心題型全面擊破！';
        tags.innerHTML = `
          <span class="hero-pill">國中一年級 2-2</span>
          <span class="hero-pill accent">短除階梯演繹</span>
          <span class="hero-pill">互質反例大擊破</span>
          <span class="hero-pill gold">NONOBALANA 3D 浮島</span>
        `;
      } else if (unitKey === 'lcm') {
        img.src = 'images/lcm_pavilion_hero.png';
        img.alt = '最小公倍數展館 3D 浮島';
        title.textContent = '⚡ 最小公倍數經典展館 (Least Common Multiple)';
        desc.textContent = '倍數雷達首次交會、三數短除法關鍵雙階過濾、兩數乘積定理 (a,b)×[a,b]=ab、三數乘積大陷阱 30≠90、長方形拼合幾何應用！6 大必考題一網打盡！';
        tags.innerHTML = `
          <span class="hero-pill">國中一年級 2-2</span>
          <span class="hero-pill gold">倍數雷達波</span>
          <span class="hero-pill accent">兩數乘積定理</span>
          <span class="hero-pill" style="background:#fee2e2; color:#b91c1c; border-color:#fca5a5;">三數乘積大陷阱</span>
        `;
      } else if (unitKey === 'exam22') {
        img.src = 'images/exam22_pavilion_hero.png';
        img.alt = '2-2 會考經典真題特訓館 3D 浮島';
        title.textContent = '🏆 2-2 會考基測經典真題特訓館 (Exam Master)';
        desc.textContent = '完整收錄 2-2 歷屆會考與基測 10 大核心魔王題：106會考252因數、108會考420限制、107補考倍數、110會考平方整除、105會考公倍偵測、100基測餘數、109補考麵包收入、50箱投球素養與水利署三區限水非選大題！';
        tags.innerHTML = `
          <span class="hero-pill" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">🏆 歷屆會考/基測 10 題</span>
          <span class="hero-pill accent">會考素養題型</span>
          <span class="hero-pill" style="background:#fee2e2; color:#b91c1c; border-color:#fca5a5;">水利署非選大題</span>
          <span class="hero-pill gold">NONOBALANA 浮島</span>
        `;
      } else {
        img.src = 'images/gcd_pavilion_hero.png';
        img.alt = '2-1 會考全錦囊';
        title.textContent = '🌟 2-1 因倍質數會考全錦囊 (Review)';
        desc.textContent = '精選 107~112 歷屆會考基測 8 道高鑑別度經典魔王題：花費因倍篩選、216與18倍因數交集、30張紙牌骨牌篩除法、質數密碼！';
        tags.innerHTML = `
          <span class="hero-pill">國中一年級 2-1</span>
          <span class="hero-pill accent">107~112 歷屆會考</span>
          <span class="hero-pill gold">名師素養避坑</span>
        `;
      }
    }

    
    /* =====================================================================
       深層網址分享與連結跳轉機制 (Deep Link Engine)
       ===================================================================== */
        function copyCurrentSlideLink() {
      const q = getActiveDiagramDataset()[currentDiagramQIndex];
      const baseUrl = window.location.origin + window.location.pathname;
      const shareUrl = `${baseUrl}#unit=${currentDiagramUnit}&q=${q.id}&step=${currentDiagramSlideStep}`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showModal('🔗 簡報分享連結已複製！', `題目專屬動畫簡報連結已複製到剪貼簿：\n\n${shareUrl}\n\n可直接傳給學生或老師，點擊即直接開啟第 ${q.id} 題第 ${currentDiagramSlideStep + 1} 步解題簡報！`, '📋');
        }).catch(() => {
          prompt('請複製以下專屬題解動畫連結：', shareUrl);
        });
      } else {
        prompt('請複製以下專屬題解動畫連結：', shareUrl);
      }
    }

    function handleUrlDeepLink() {
      const hash = window.location.hash.substring(1);
      if (!hash) return;

      if (hash === 'world') {
        showView('view-map');
        switchMapMode('world');
        return;
      } else if (hash === 'island1') {
        showView('view-island-1');
        return;
      } else if (hash === 'island2') {
        showView('view-island-2');
        return;
      } else if (hash === 'island3') {
        showView('view-island-3');
        return;
      } else if (hash === 'sieve') {
        showView('view-lab-sieve');
        return;
      } else if (hash === 'factor') {
        showView('view-lab-factor');
        return;
      } else if (hash === 'boat') {
        showView('view-boat');
        return;
      } else if (hash === 'gcd') {
        showPavilionDirect('gcd');
        return;
      } else if (hash === 'lcm') {
        showPavilionDirect('lcm');
        return;
      } else if (hash === 'exam22') {
        showPavilionDirect('exam22');
        return;
      }

      const params = new URLSearchParams(hash);
      const unit = params.get('unit');
      const q = parseInt(params.get('q'));
      const step = parseInt(params.get('step')) || 0;

      if (unit) {
        showView('view-diagram-island');
        const qIdx = (!isNaN(q) && q > 0) ? q - 1 : 0;
        switchDiagramPavilion(unit, qIdx);
        if (!isNaN(step) && step >= 0 && step <= 3) {
          gotoSlideStep(step);
        }
      }
    }

    
    /* =====================================================================
       三大洋七大洲地理資料庫 (World Oceans & Continents Database)
       ===================================================================== */

function openWorldGeoDrawer(key) {
      const data = WORLD_GEO_DATA[key];
      if (!data) return;

      document.getElementById('drawer-title').textContent = data.title;
      document.getElementById('drawer-desc').textContent = data.desc;
      currentPinTargetView = 'view-diagram-island';

      const drawer = document.getElementById('pin-popup-drawer');
      drawer.classList.add('show');
    }

    // 地圖模式切換（3D台灣、三大洋七大洲、單元卡片）
    function switchMapMode(mode) {
      const sandbox = document.getElementById('diorama-sandbox-container');
      const cards = document.getElementById('archipelago-cards');
      const taiwanSvg = sandbox.querySelector('svg:not(#world-map-svg)');
      const worldSvg = document.getElementById('world-map-svg');
      const worldPins = document.getElementById('world-pins-container');

      // 台灣原生 pins
      const taiwanPins = sandbox.querySelectorAll('.diorama-pin:not(#world-pins-container .diorama-pin)');

      const btn3d = document.getElementById('btn-mode-3d');
      const btnWorld = document.getElementById('btn-mode-world');
      const btnCards = document.getElementById('btn-mode-cards');

      btn3d.classList.remove('active');
      if (btnWorld) btnWorld.classList.remove('active');
      btnCards.classList.remove('active');

      if (mode === '3d') {
        sandbox.style.display = 'block';
        cards.style.display = 'none';
        btn3d.classList.add('active');
        taiwanSvg.style.display = 'block';
        worldSvg.style.display = 'none';
        worldPins.style.display = 'none';
        taiwanPins.forEach(p => p.style.display = 'block');
      } else if (mode === 'world') {
        sandbox.style.display = 'block';
        cards.style.display = 'none';
        if (btnWorld) btnWorld.classList.add('active');
        taiwanSvg.style.display = 'none';
        worldSvg.style.display = 'block';
        worldPins.style.display = 'block';
        taiwanPins.forEach(p => p.style.display = 'none');
      } else {
        sandbox.style.display = 'none';
        cards.style.display = 'grid';
        btnCards.classList.add('active');
      }
    }

    /* =====================================================================
       會考解題動態影片播放機模式 (Animated Video Player Engine)
       ===================================================================== */
    let isVideoModePlaying = false;
    let videoModeTimer = null;
    let videoStep = 0;

    function toggleAnimatedVideoMode() {
      const btn = document.getElementById('btn-play-video-mode');
      const barContainer = document.getElementById('video-progress-bar-container');
      const barFill = document.getElementById('video-progress-fill');

      if (isVideoModePlaying) {
        // 暫停影片
        clearInterval(videoModeTimer);
        isVideoModePlaying = false;
        btn.innerHTML = '▶️ 播放解題動態影片';
        btn.style.background = '#e11d48';
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } else {
        // 開始播放影片模式
        isVideoModePlaying = true;
        btn.innerHTML = '⏸️ 暫停解題影片';
        btn.style.background = '#d97706';
        barContainer.style.display = 'block';

        videoStep = 0;
        gotoSlideStep(videoStep);
        playVoiceover();

        let progress = 0;
        barFill.style.width = '0%';

        videoModeTimer = setInterval(() => {
          progress += 2;
          barFill.style.width = `${progress}%`;

          // 每 25% 前進一步投影片
          if (progress === 25) {
            gotoSlideStep(1);
            playVoiceover();
          } else if (progress === 50) {
            gotoSlideStep(2);
            playVoiceover();
          } else if (progress === 75) {
            gotoSlideStep(3);
            playVoiceover();
          } else if (progress >= 100) {
            clearInterval(videoModeTimer);
            isVideoModePlaying = false;
            btn.innerHTML = '🔄 重播解題影片';
            btn.style.background = '#10b981';
            showModal('🎬 影片放映完畢！', '本題 4 大步驟核心思維與名師避坑已全數演繹完畢！歡迎點擊下一題或即時選答檢驗！', '🎉');
          }
        }, 300); // 總時長約 15 秒精華動態演繹
      }
    }

    
    function openLinksDirectoryModal() {
      document.getElementById('links-directory-modal').style.display = 'flex';
    }

    function closeLinksDirectoryModal() {
      document.getElementById('links-directory-modal').style.display = 'none';
    }

    function copyDirectLink(url) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          showModal('📋 複製成功！', `已複製連結至剪貼簿：\n${url}`, '🔗');
        });
      } else {
        prompt('請複製以下連結：', url);
      }
    }

    function switchDiagramUnit(unitKey) {
      currentDiagramUnit = unitKey;
      currentDiagramQIndex = 0;
      currentDiagramSlideStep = 0;

      document.getElementById('btn-unit-ch1').classList.toggle('active', unitKey === 'ch1');
      document.getElementById('btn-unit-ch2').classList.toggle('active', unitKey === 'ch2');

      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
    }

    function initDiagramIsland() {
      const navbar = document.getElementById('diagram-q-navbar');
      navbar.innerHTML = '';
      const dataset = getActiveDiagramDataset();
      dataset.forEach((q, idx) => {
        const btn = document.createElement('button');
        btn.className = `btn-q-select ${idx === 0 ? 'active' : ''}`;
        btn.id = `btn-dq-${idx}`;
        btn.innerHTML = `<span>題 ${idx + 1}</span> <span style="font-size:0.75rem; opacity:0.8;">${q.source}</span>`;
        btn.onclick = () => selectDiagramQuestion(idx);
        navbar.appendChild(btn);
      });

      renderCurrentDiagramSlide();
      renderDiagramInstantQuiz();
    }

    function selectDiagramQuestion(idx) {
      currentDiagramQIndex = idx;
      currentDiagramSlideStep = 0;
      document.querySelectorAll('.btn-q-select').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById(`btn-dq-${idx}`);
      if (activeBtn) activeBtn.classList.add('active');

      renderCurrentDiagramSlide();
      renderDiagramInstantQuiz();
    }

    function renderCurrentDiagramSlide() {
      const q = getActiveDiagramDataset()[currentDiagramQIndex];
      const stepData = q.steps[currentDiagramSlideStep];

      document.getElementById('current-slide-qtitle').innerHTML = `
        <span>第 ${q.id} 題：${q.title}</span>
        <span class="slide-source-tag">${q.source}</span>
      `;

      // 更新指示器藥丸
      document.querySelectorAll('.step-pill').forEach((pill, idx) => {
        pill.classList.toggle('active', idx === currentDiagramSlideStep);
      });

      document.getElementById('slide-progress-text').textContent = `步驟 ${currentDiagramSlideStep + 1} / 4`;

      // 渲染主畫面
      const screen = document.getElementById('slide-screen-content');
      screen.innerHTML = `
        <div style="font-size:1.1rem; font-weight:800; color:#0369a1; margin-bottom:12px;">
          ${stepData.badge}
        </div>
        ${stepData.html}
      `;
    }

    function nextSlideStep() {
      if (currentDiagramSlideStep < 3) {
        currentDiagramSlideStep++;
        renderCurrentDiagramSlide();
      } else {
        const curDataset = getActiveDiagramDataset();
        if (currentDiagramQIndex < curDataset.length - 1) {
          selectDiagramQuestion(currentDiagramQIndex + 1);
        } else {
          showModal('🎉 8 大魔王題全數剖析完畢！', '你已經掌握了 107~112 會考與基測所有核心命題陷阱與解題絕招！', '🏆');
        }
      }
    }

    function prevSlideStep() {
      if (currentDiagramSlideStep > 0) {
        currentDiagramSlideStep--;
        renderCurrentDiagramSlide();
      }
    }

    function gotoSlideStep(step) {
      currentDiagramSlideStep = step;
      renderCurrentDiagramSlide();
    }

    function playVoiceover() {
      const q = getActiveDiagramDataset()[currentDiagramQIndex];
      const text = q.steps[currentDiagramSlideStep].speech;
      speakText(text);
    }

    function renderDiagramInstantQuiz() {
      const q = getActiveDiagramDataset()[currentDiagramQIndex];
      const container = document.getElementById('diagram-instant-quiz');

      let optionsHtml = '';
      q.options.forEach((opt, idx) => {
        optionsHtml += `
          <button class="option-btn" onclick="checkDiagramAnswer(${idx}, ${q.ans})">
            <span class="option-key">${['A','B','C','D'][idx]}</span>
            <span>${opt.substring(4)}</span>
          </button>
        `;
      });

      container.innerHTML = `
        <div class="quiz-meta">
          <span class="quiz-number">即時自我挑戰：第 ${q.id} 題</span>
          <span style="font-weight:700; color:#64748b;">先動腦選選看，再看上方動畫簡報驗證！</span>
        </div>
        <div class="quiz-question">${q.title}</div>
        <div class="quiz-options grid-2">${optionsHtml}</div>
        <div class="quiz-explanation" id="diagram-instant-exp"></div>
      `;
    }

    function checkDiagramAnswer(selectedIdx, correctIdx) {
      const container = document.getElementById('diagram-instant-quiz');
      const buttons = container.querySelectorAll('.option-btn');
      const exp = document.getElementById('diagram-instant-exp');

      buttons.forEach(btn => btn.disabled = true);

      if (selectedIdx === correctIdx) {
        buttons[selectedIdx].classList.add('correct');
        exp.innerHTML = `🎉 恭喜答對！正確答案是 (${['A','B','C','D'][correctIdx]})！請觀看上方簡報步驟 2~4 查看名師深度圖解與避坑秘笈！`;
        STATE.stars += 1;
        updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
      } else {
        buttons[selectedIdx].classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
        exp.innerHTML = `❌ 答錯了喔！正確答案是 (${['A','B','C','D'][correctIdx]})。別灰心，立刻看上方簡報逐步動畫找出思考盲點！`;
      }
      exp.classList.add('show');
    }

    window.addEventListener('DOMContentLoaded', () => {
      renderQuizList(QUIZ_ISLAND_1, 'quiz-container-island-1', 'island-1');
      renderQuizList(QUIZ_ISLAND_2, 'quiz-container-island-2', 'island-2');
      renderQuizList(QUIZ_ISLAND_3, 'quiz-container-island-3', 'island-3');

      initSieveBoard();
      generateRainbowFactors();
      initLadderMachine();
      renderBoatQuestion();
      initMatchGame();
      updateStatsUI();
      initDiagramIsland();
      handleUrlDeepLink();
      window.addEventListener('hashchange', handleUrlDeepLink);
    });
