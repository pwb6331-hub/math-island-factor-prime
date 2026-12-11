/* 因倍密碼島：地圖 Pin 與世界地理資料模組（由 index.html 拆出，內容未改） */
const PIN_INFO_DATA = {
      'matsu': {
        title: '⚓ 馬祖・彩虹因數與短除拆解島',
        desc: '透過矩形陣列自動配對彩虹因數，手動操作短除法梯級一步步拆解標準分解式！',
        viewId: 'view-lab-factor'
      },
      'penghu': {
        title: '🌊 澎湖・埃拉托斯特尼質數篩法島',
        desc: '體驗古希臘學者動態篩選百數表的智慧！了解 17 年週期蟬與現代 RSA 網路密碼學的守護盾牌。',
        viewId: 'view-lab-sieve'
      },
      'newtaipei': {
        title: '🏙️ 新北・因倍定義海港',
        desc: '學習 a=b×c 的精準定義！掌握 0 與 1 的因倍特權，學會彩虹乘積配對求法。',
        viewId: 'view-island-1'
      },
      'hsinchu': {
        title: '🔬 新竹・末位數雷達哨站',
        desc: '2 的倍數看偶數，5 的倍數看 0 或 5；4 的倍數檢查末兩位，8 的倍數檢查末三位！',
        viewId: 'view-island-2'
      },
      'miaoli': {
        title: '🍓 苗栗・各數字和天秤峰',
        desc: '不必長除法！將每個位數的數字相加，只要總和是 3 或 9 的倍數，該數就是 3 或 9 的倍數！',
        viewId: 'view-island-2'
      },
      'taichung': {
        title: '☀️ 台中・倍數邏輯陷阱峰',
        desc: '⚠️ 重大警示：9 的倍數「一定」是 3 的倍數；但 3 的倍數「不一定」是 9 的倍數！',
        viewId: 'view-island-2'
      },
      'nantou': {
        title: '🌲 南投・奇偶位差之森',
        desc: '11 的倍數判別絕招：奇數位數字和與偶數位數字和的差值若為 0 或 11 的倍數，即為 11 的倍數！',
        viewId: 'view-island-2'
      },
      'tainan': {
        title: '🏰 台南・四大偽質數魔王古堡',
        desc: '🚨 會考必考陷阱：51=3×17、57=3×19、87=3×29、91=7×13！牠們全都是合數，千萬別上當！',
        viewId: 'view-island-3'
      },
      'kaohsiung': {
        title: '🚢 高雄・質數神殿與標準分解式',
        desc: '大於 1 且只有 1 與本身的數為質數；2 是唯一偶數質數。學習短除法與質因數標準指數形式。',
        viewId: 'view-island-3'
      },
      
      'diagram_ch2': {
        title: '🧩 經典圖解館 2・因數倍數與質數 (8大題動畫簡報)',
        desc: '筆記本花費因倍篩選、216與18倍因數交集、30張紙牌骨牌篩除法、45矩形長寬和、79質數與91偽質數、30*c質數數線尺規！',
        viewId: 'view-diagram-island',
        unit: 'ch2'
      },
            // 國中 2-2 最大公因數與最小公倍數全新地標
      'taipei_gcd': {
        title: '🏛️ 台北・公因數彩虹門 (GCD 經典 1)',
        desc: '18 與 30 的所有正因數彩虹對照與交集圈選！掌握所有公因數皆為最大公因數之因數重要概念！',
        viewId: 'view-diagram-island',
        unit: 'gcd',
        q: 1
      },
      'newtaipei_gcd': {
        title: '🪜 新北・180與135短除階梯 (GCD 經典 3)',
        desc: '短除法階梯與標準分解式共同質因數最小次方對決！求得 (180, 135) = 3² × 5 = 45！',
        viewId: 'view-diagram-island',
        unit: 'gcd',
        q: 3
      },
      'taoyuan_gcd': {
        title: '⚡ 桃園・互質雙子星反例塔 (GCD 經典 2)',
        desc: '擊破會考致命迷思！(4, 9)=1 互質但兩數皆為合數！相異質數必互質，互質不一定都是質數！',
        viewId: 'view-diagram-island',
        unit: 'gcd',
        q: 2
      },
      'taichung_gcd': {
        title: '📐 台中・正方形切割工坊 (GCD 經典 4)',
        desc: '180×135 長方形切割成大小相同之最大正方形，邊長為最大公因數 45 公分，共切出 4×3=12 個正方形！',
        viewId: 'view-diagram-island',
        unit: 'gcd',
        q: 4
      },
      'tainan_lcm': {
        title: '📡 台南・12與18倍數雷達站 (LCM 經典 1)',
        desc: '12 與 18 倍數雷達波首次交會於 36！所有公倍數皆為最小公倍數 [12, 18]=36 之正整數倍！',
        viewId: 'view-diagram-island',
        unit: 'lcm',
        q: 1
      },
      'kaohsiung_lcm': {
        title: '🚢 高雄・三數短除轉運站 (LCM 經典 3)',
        desc: '15、18、30 三數短除法雙階過濾！先除三數公因數，再除任意兩數公因數，除不盡照抄，算得 [15,18,30]=90！',
        viewId: 'view-diagram-island',
        unit: 'lcm',
        q: 3
      },
      'hualien_lcm': {
        title: '⚖️ 花蓮・兩數乘積天秤峽谷 (LCM 經典 4)',
        desc: '兩正整數乘積公式 (a, b) × [a, b] = a × b！質因數最小次方與最大次方相加等於原數總次方之精妙驗證！',
        viewId: 'view-diagram-island',
        unit: 'lcm',
        q: 4
      },
      'taitung_lcm': {
        title: '🕳️ 台東・三數乘積迷思黑洞 (LCM 經典 5)',
        desc: '會考殺手級陷阱！任意三數 (a, b, c) × [a, b, c]「不一定等於」三數乘積！以 a=3, b=5, c=6 實測 30 ≠ 90！',
        viewId: 'view-diagram-island',
        unit: 'lcm',
        q: 5
      },
      'yilan_lcm': {
        title: '🧱 宜蘭・長方形拼磚幾何島 (LCM 經典 6)',
        desc: '12×18 卡片拼成最小大正方形，邊長為最小公倍數 [12, 18]=36 公分，橫排 3 張縱排 2 張共需 6 張卡片！',
        viewId: 'view-diagram-island',
        unit: 'lcm',
        q: 6
      },
            // 國中 2-2 歷屆會考真題地標
      'chiayi_exam22': {
        title: '🎯 嘉義・106會考252指數標竿 (會考 1)',
        desc: '106會考真題！(x, 252)=42，指數逆推矩陣對照，找出共同質因數最小次方命中正解！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 1
      },
      'changhua_exam22': {
        title: '🔬 彰化・108會考420因數篩檢站 (會考 2)',
        desc: '108會考真題！(a, 420)=35，擋箭牌邏輯大考驗！20絕不可能、25完全可能！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 2
      },
      'yunlin_exam22': {
        title: '⚖️ 雲林・110會考平方整除魔王 (會考 4)',
        desc: '110會考真題！a×b=2⁵×3²×5，兩數乘積必被最大公因數平方整除，8的平方破表不可行！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 4
      },
      'pingtung_exam22': {
        title: '🚢 屏東・105會考公倍偵測港 (會考 5)',
        desc: '105會考真題！(a,b)=12、(a,c)=18、50<a<100，鎖定a=72，反證8絕不能是b的因數！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 5
      },
      'kinmen_exam22': {
        title: '🍞 金門・109會考525麵包同額島 (會考 7)',
        desc: '109會考補考真題！15、25、35麵包收入相等，最小公倍數525元鎖定501~750區間！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 7
      },
      'matsu_exam22': {
        title: '📦 馬祖・50箱投球素養旗艦島 (會考 8-9)',
        desc: '119頁素養題！同時投球看[2,3]=6公倍數；奇數顆球看完全平方數因數奇數個！',
        viewId: 'view-diagram-island',
        unit: 'exam22',
        q: 8
      },
      'boat': {
        title: '⛵ 東部海域・會考小船碼頭 (27 題)',
        desc: '航向歷屆會考基測變形題庫！擁有 3 顆愛心護盾，答錯扣血，即時顯示名師解析。',
        viewId: 'view-boat'
      }
    };

const WORLD_GEO_DATA = {
      'asia': {
        title: '🌏 亞 洲 (Asia)・全球最大洲',
        desc: '世界面積最大、人口最多的大洲！與歐洲相連形成「歐亞大陸」（全球最大陸塊）。分界線為烏拉山、烏拉河、高加索山、黑海及土耳其海峽！與非洲以蘇伊士運河為界。'
      },
      'europe': {
        title: '🏰 歐 洲 (Europe)・歐亞大陸西側',
        desc: '海岸線曲折，多島嶼半島。南隔地中海、直布羅陀海峽與非洲相望，東以烏拉山與亞洲接壤。'
      },
      'africa': {
        title: '🦁 非 洲 (Africa)・高原大陸與蘇伊士運河',
        desc: '赤道橫貫中央，熱帶氣候最廣。東北隅以「蘇伊士運河」與紅海和亞洲為界，隔地中海與歐洲相望。'
      },
      'namerica': {
        title: '🗽 北美洲 (North America)・白令海峽與巴拿馬運河',
        desc: '西北隔白令海峽與亞洲相望；南端以「巴拿馬運河」與南美洲為界，東臨大西洋，西瀕太平洋。'
      },
      'samerica': {
        title: '🦜 南美洲 (South America)・安地斯山脈與亞馬遜河',
        desc: '全洲大部分位於南半球，西側有綿長的安地斯山脈。北部以巴拿馬運河與北美洲相連。'
      },
      'oceania': {
        title: '🦘 大洋洲 (Oceania)・全球面積最小洲',
        desc: '由澳大利亞大陸、紐西蘭及太平洋上成千上萬個島嶼組成，四面環海，生態獨特孤立演化。'
      },
      'antarctica': {
        title: '🐧 南極洲 (Antarctica)・白色極地大陸',
        desc: '全境為厚重冰原覆蓋，氣候極端酷寒、乾燥、烈風，無永久居民，受國際南極條約保護。'
      },
      'pacific': {
        title: '🌊 太 平 洋 (Pacific Ocean)・全球最大洋',
        desc: '面積佔全球海洋近一半！環太平洋火山地震帶環繞，西臨亞洲與大洋洲，東連南北美洲。'
      },
      'atlantic': {
        title: '🌊 大 西 洋 (Atlantic Ocean)・S型大洋',
        desc: '呈巨大 S 型南北延伸，介於歐洲、非洲與南北美洲之間，航運與貿易歷史極度繁忙。'
      },
      'indian': {
        title: '🌊 印 度 洋 (Indian Ocean)・熱帶季風大洋',
        desc: '位於亞洲、非洲、大洋洲與南極洲之間，是往來歐亞非三大洲的海上能源與貿易生命線。'
      }
    };
