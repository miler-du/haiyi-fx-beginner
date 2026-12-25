# HAIYI FX 專案總覽（給每個 Claude 對話先讀）

> 這份檔案是跨對話的共同記憶。每次做完一個階段就更新「目前進度」與「Branch 一覽」。
> 每週一會有排程把這份內容同步到 Google 雲端（資料夾「HAIYI 產品企劃」）。
> 最後更新：2026-12-25（IG 課程入口改版、三網址健檢）

## 產品
- HAIYI 駭異科技的外匯／黃金**模擬交易教育** App。只用虛擬資金，不提供真實交易、代客操作或投資建議。
- 學員路徑（B2C）：IG／影片 → HAIYI 學院 → 免費新手版 → 嘖嘖早鳥／候補名單。
- 招商頁只私下給投資人與平台窗口（B2B）。**學員頁面不可連到招商頁。**
- 上線規劃：2027 除夕是 2/5，嘖嘖上線日評估改到年後開工；金流審核天數待嘖嘖窗口確認。

## 網址
| 用途 | 網址 | Repo |
|---|---|---|
| 主 App（完整版，有邀請碼門檻） | https://miler-du.github.io/FX/ | miler-du/FX（index.html） |
| 免費新手版 | https://miler-du.github.io/haiyi-fx-beginner/index.html | miler-du/haiyi-fx-beginner |
| HAIYI 學院 | https://miler-du.github.io/haiyi-fx-beginner/learn.html | miler-du/haiyi-fx-beginner（learn.html、notes.json） |
| 招商頁（只私下傳） | https://miler-du.github.io/haiyi-preview-7k3q/ | miler-du/haiyi-preview-7k3q |
| Supabase 專案 haiyi-fx（東京） | https://supabase.com/dashboard/project/ageqvibgssqrrjstagik | — |
| Instagram | https://www.instagram.com/ethen_vale/ | — |

## 共同規則（每次動手都要遵守）
- 動手前先 git pull 最新版，以最新版為基礎修改，不可用舊檔覆蓋。
- 動手前先列出要改的檔案與做法，等使用者確認再開始。
- 每個階段開新 branch，commit 訊息用繁中寫清楚；不可直接推 main，等使用者確認再合併。
- 風格：深海軍藍底＋青色 #00C7E6／紫色 #A23BFF，Circuit Line 線條圖示，品牌色寫成 CSS 變數。
- K 線顏色 #26a69a／#ef5350 不可更動。
- 四種語言：繁中、English、日本語、한국어，新文字一律放進 i18n 字典。
- 按鈕點擊區至少 44×44pt；輸入框字級至少 16px。
- 不可放券商開戶、推薦碼、返佣、出入金連結。主 App 的「券商清單＋前往下單」暫停，等律師確認。
- 「支持 HAIYI」全站只在頁尾出現一次，連嘖嘖早鳥或候補名單（都還沒上線前先不放連結）。
- 「開始練習」只有能載入同一個情境時才顯示。
- 法規寫作：過去式或條件假設句；重點放在風險計算；不寫穩賺、高勝率、翻倍、財富自由、保證獲利；學院不公開勝率、平均 R、累計獲利。
- 測試用備份資料，不可破壞用戶的餘額、持倉、畫線；截圖三種畫面：手機直向 390、手機橫向、電腦版 1440。
- Twelve Data 用伺服器金鑰提供行情需要商用授權，公開上線前要提醒使用者確認。

## 工作順序（提示詞 v2）
| # | 內容 | Repo | 狀態 |
|---|---|---|---|
| 0 | P0 交易引擎與資安修正 | FX | 合併版在 `claude/p0-merged`，待使用者確認合併 |
| 1 | 學院列表＋內文頁改版 | haiyi-fx-beginner | academy-v2 已上線（2026-12-08 合併）；介面要整個重新設計（使用者會拿 GPT 提示詞做設計稿） |
| 2 | 新手教學模式（真的能練） | haiyi-fx-beginner | 已上線；改版成「IG 課程入口」在 `claude/ig-course-entry` 待確認合併（風險課 4、K 線課 3、工具課 1，`?c=risk1` 短網址） |
| 3 | 下單介面改版（新手看得懂、台灣槓桿） | haiyi-fx-beginner | 已上線：停損停利預設填價格、依風險算手數、換算說明、滑價提醒；FX 完整版的對應功能未做 |
| 4 | 新手課程 8 堂（預留影片） | haiyi-fx-beginner | 未開始 |
| 5A | Supabase 候補名單 | FX＋beginner | waitlist 表已建在 Supabase（只能新增、不能讀）；新手版頁尾表單在 `claude/waitlist-5a` 待確認合併；FX 完整版未接 |
| 5B | Supabase 完整後端 | FX＋beginner | 未開始，前置條件是 P0 合併 |

## Branch 一覽
### miler-du/FX
| Branch | 內容 | 狀態 |
|---|---|---|
| main | 線上版（邀請碼門檻 1.0 預覽） | 線上 |
| claude/p0-merged | P0 合併版（以 p0-trading-security 為主，補上 p0-fixes） | **待確認合併** |
| p0-trading-security | 另一個對話做的 P0 | 已併入 p0-merged，可刪 |
| claude/p0-fixes | 這個對話做的 P0 | 已併入 p0-merged，可刪 |
| claude/brave-bardeen-ibcbee | 主 App 教學模式 `?lesson=`（3 題） | 待決定：搬到新手版後可能不合併 |
| claude/project-memory | 這份 CLAUDE.md | 待確認合併 |
| claude/fervent-fermat-imjz6d | 種子測試期間關閉戰區（聊天室＋公告欄） | 待確認 |
| haiyi-circuit-icons、landscape-chart-focus | 較早的圖示與橫向圖表 | 舊 |

### miler-du/haiyi-fx-beginner
| Branch | 內容 | 狀態 |
|---|---|---|
| main | 線上版 | 線上 |
| claude/academy-v2 | 學院改版 | 已合併到 main |
| claude/academy-redesign | 另一個對話做的學院改版 | 未採用，可刪 |
| claude/beginner-v2 | 新手練習首頁＋教學模式 `#lab=`＋新下單介面；舊工具頁移到 lab.html | 已合併到 main（2026-12-08） |
| claude/academy-practice | 教學字卡精簡（一開始就動手）＋學院→練習→回筆記的完整測試 | 已合併到 main |
| claude/academy-all-lessons | 學院 8 篇筆記全部有練習（新增 K 線四價、均線交叉、布林通道、回測）；學院移除臨時 logo | 已合併到 main |
| claude/basic-advanced | 首頁＝基礎教學（外匯、點差、保證金、手數、自由練習、金鑰申請教學＋影片預留）；進階教學 `#adv`（停損、復盤、K 線、均線、布林、回測）；刪除舊 lab.html（只留轉址） | 已合併到 main |
| claude/waitlist-5a | 5A 候補名單：頁尾「支持 HAIYI」表單接 Supabase；學院頁尾連過去 | 待確認合併（使用者決定之後另開聊天處理） |
| claude/ig-course-entry | IG 課程入口：課程目錄、入口卡、`?c=` 短網址、新題「風險課 1」（XAU、不移停損）、學院課程代號與筆記英日韓翻譯；健檢修正（英文手機跑版、學院 44px／16px、GA4 告知、金鑰教學註明邀請制、campaign.html 不再轉招商頁） | **待確認合併** |
| claude/project-memory | 這份 CLAUDE.md | 待確認合併 |

## 產品策略（要記住，2026-12-08 使用者決定）
- **停損停利輸入**：預設填「價格」（跟 MT5 等真實平台一致）；金額、點數只當換算教學。順序是「最多虧多少 → 停損價 → 依風險算手數」。都要附滑價提醒。FX 完整版之後加「輸入方式」系統設定（預設價格）＋依風險算手數。詳見雲端「策略｜停損停利輸入方式」。
- **每篇學院筆記都要能練**：notes.json 的 `lesson` 對應 scenarios.json 的 id；上架筆記就要同時上架練習題。沒有練習題的筆記不顯示「開始練習」。
- **教學字卡**：一開始就動手，每張卡一兩句；說明放在結束後的復盤。
- **IG 課程入口（2026-12-25 使用者決定，取代基礎／進階分頁）**：IG 每篇課程貼文（風險課 1＝停損怎麼設…）都對應新手版同名的一課；主頁連結進來可直接練同一課，也可「略過教學，逛 HAIYI 學院」。第一次進站自動跳出風險課 1 入口卡（只跳一次）。短網址 `index.html?c=risk1`／`kline1`／`tool1`，編號＝scenarios.json 裡同一個 `course` 的順序，**新課加在該組最後面，不要插隊**，否則 IG 舊貼文的編號會錯。學院筆記卡會自動顯示同一個代號。IG 圖片上的數字要和練習題一致（風險課 1：本金 US$10,000、1.5%＝US$150、停損距離 US$5＝50 點、0.3 手）。
- ~~頁面分工~~（已由 IG 課程入口取代）：新練習題預設放進階，`BASIC_IDS` 決定哪些算基礎。金鑰教學影片網址填在 `KEY_VIDEO`。舊「進階工具」頁已淘汰，不要再做。
- **Logo**：公司有自己的 logo；在拿到正式 logo 檔之前，所有頁面不放任何臨時 logo 圖示，只放文字。
- **上架前測試**：學院筆記頁 → 開始練習 → 完成整題 → 回到筆記，四種語言＋手機直向／橫向／電腦版都要通過（測試腳本做法見 claude/academy-practice 的 commit 說明）。
- **比賽 → 學院筆記**：比賽期間 Supabase 即時記錄參賽者模擬交易（要事先同意，可撤回）；賽後只有前三名做成學院筆記＋同一段行情的練習題。
- **作者呈現**：官方筆記用官方頭貼；前三名學員一律匿名代號，不顯示本名、頭貼、社群、聯絡方式、外部連結，不提供私訊，防止私下帶單。類似 591「物件 → 仲介 → 戰績」，但作者是匿名。
- **衝突待律師確認**：共同規則禁止學院公開勝率、平均 R、累計獲利；作者頁建議改顯示風險紀律指標（有設停損比例、單筆風險占本金、最大回撤）。詳見雲端「策略｜學院筆記 × 比賽」。

## 後端（Supabase haiyi-fx）
- 新表預設不開放給前端；每張表都要明確 GRANT＋開 RLS（事件觸發器 ensure_rls 會自動開 RLS）。改完跑安全檢查（advisors）要 0 警告。
- `waitlist`：前端用 publishable key 只能 INSERT（email、lang、source、consent、consent_version），不能讀。名單在 Dashboard → Table Editor → waitlist 看；有人要取消就填 withdrawn_at 或刪除。SQL 紀錄在 haiyi-fx-beginner 的 supabase/migrations。
- 架構方向（使用者 2026-12-08 同意）：學院／新手版／FX 共用同一個 Supabase 帳號體系；學院與新手版不強迫登入；學習資料只能在同意下去識別化、彙總後對外提供（個資法，待律師）。正式收費前網站從 GitHub Pages 搬到 Cloudflare Pages 或 Vercel。

## 程式重點（主 App index.html）
- 單一 HTML 檔、原生 JS。狀態 `S` 存在 localStorage `fxp1`（教學模式用 `lesson_fxp1`）。
- i18n：`I18N` 字典以繁中為 key、值為 [en, ja, ko]；其餘文字機器翻譯。新增字串用 `Object.assign(I18N,{...})`。
- 交易引擎：openPos／closePos／checkBar／setPx／stopOut（維持率 50%）；買用 ask、賣用 bid；報價超過 90 秒 `quoteFresh()` 為 false 就不可成交。
- 安全：`esc()`、`safeUrl()`、`safeImg()`、`validateState()`；付費只看 `ENT.paid`（之後由 Supabase entitlement 寫入）。
- 邀請碼門檻存在 localStorage `fxp_invite`（存的是邀請碼的 SHA-256）。

## 待外部確認（不屬於 Claude Code）
- 律師：學院寫作規範、券商連結、隱私權政策、付費完整版定位。
- 嘖嘖窗口：金流審核天數、年後上線日期。
- Twelve Data：商用與顯示授權報價。
