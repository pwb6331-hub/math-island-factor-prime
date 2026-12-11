# 因倍密碼島模組化與圖塊現代化計畫

## 為什麼拆
原本全部擠在單一 `index.html`（347,127 bytes、6,885 行，粗估約 9 萬 tokens）。
每次不管改全域（世界地圖）還是本島（台灣群島），工具都要讀寫整份檔案，消耗使用量。
拆成模組後，改哪一塊只讀哪一個檔案。

## 模組對照（第一階段：內容不變，只搬家）
| 檔案 | 內容 | 大小 |
|---|---|---|
| `index.html` | 頁面結構、SVG 群島圖塊 | 71,663 bytes |
| `assets/css/main.css` | 全部樣式 | 36,290 bytes |
| `assets/js/data-questions.js` | 狀態、三島測驗、會考小船 42 題、配對 | 27,583 bytes |
| `assets/js/data-diagram.js` | 圖解館題庫（exam22/gcd/lcm/ch2） | 151,039 bytes |
| `assets/js/data-map.js` | 地圖 Pin 資料、世界地理資料 | 10,260 bytes |
| `assets/js/app.js` | 互動邏輯 | 49,418 bytes |

載入順序固定：data-questions → data-diagram → data-map → app（皆為一般 script，全域函式不變）。
順手移除已被後段同名函式覆蓋的第一個 `switchMapMode`（死碼）。

## 之後每次修改的原則（效仿 Claude 的模組改法）
1. 改題目 → 只開對應 data 檔案，不要碰 index.html。
2. 改互動 → 只開 app.js。
3. 改外觀 → 只開 main.css 或 index.html 的 SVG 區塊。
4. 改完跑 `node --check assets/js/*.js`，再推 GitHub，線上按 Ctrl+F5 看新版。

## 第二階段：圖塊模組與現代化物件（待選範圍）
把 SVG 裡重複畫的樹、房子、燈塔、山、橋，改成 `<defs>` 裡可重用的 `<symbol>` 圖塊，
用 `<use>` 放在不同座標、縮放、換色，之後新增物件只加一個 symbol。
現代化物件候選：玻璃帷幕大樓、風力發電機、太陽能板、捷運/高鐵、跨海大橋、
現代燈塔、城堡、摩天輪、港口起重機、無人機站。
範圍三選一：A 本島群島（台灣 diorama）／ B 全域世界地圖 ／ C 島嶼卡片與 Pin。

## 第二階段進度（2026-12-11）
已完成 A 本島群島：新增 9 種可重用圖塊模組（玻璃大樓、風力發電機、太陽能板、
捷運列車、跨海大橋、摩天輪、港口吊車、松樹、無人機），以 `<symbol>` 定義在
index.html 的 SVG `<defs>`，再用 17 個 `<use>` 放到本島各處；風機與摩天輪有
緩慢旋轉動畫。之後新增物件只需加一個 symbol 再放一個 use。
