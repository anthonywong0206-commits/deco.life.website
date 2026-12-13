# Deco Life Studio｜品牌網站 v1

企業品牌前台及 CMS 管理後台，採用 Next.js App Router + React + CSS + Supabase JS。圖片已包含在專案內。暫定內容與圖片僅為設計示例，請在對外宣傳前換成真實服務、活動、聯絡資料及作品。

## 立即運行
需要 Node.js 22 或以上。解壓後進入含 package.json 的資料夾。
```sh
npm ci
npm run dev
```
- 前台：http://localhost:3000
- 後台：http://localhost:3000/admin
- 正式建置：`npm run build`，再 `npm start`

### 示範模式（尚未配置 Supabase）
不用帳戶，可直接進入 /admin。所有修改、圖片及查詢僅儲存於本瀏覽器 localStorage；同一瀏覽器、同一網址可在前台查看結果。不同裝置、網址或清除瀏覽器資料後不會同步。大型圖片可能受瀏覽器儲存容量限制。請勿輸入真實個人資料，此模式並非正式安全後台。可以在「帳戶及設定」匯出 JSON 備份。
前台內建中英文介面及示範內容，活動、服務、作品、資源及消息支援分類與獨立詳情視窗。後台支援 CRUD、排序、草稿、隱藏、預約發佈、素材上載、查詢匯出和首頁外觀。
尚未有資料的資源及消息區不展示；新增已發佈內容後即展示。真實收費、活動時間和公司聯絡資料由管理員提供。

## 上載 GitHub
1. 建立新的 GitHub repository（建議 Private）。
2. 將解壓後資料夾內全部檔案，包括 app、components、lib、public、supabase、package.json、package-lock.json、.gitignore、.env.example 等上載。不可上載 node_modules、.next 或 .env.local。
3. 也可使用 Git：
```sh
git init
git add .
git commit -m "Initial Deco Life Studio website"
git branch -M main
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin main
```

## Vercel
1. 登入 Vercel，新建 Project，Import Git Repository，選擇上面的 repo。
2. Framework Preset 選 Next.js；Root Directory 選含 package.json 的根目錄；保留預設 build 指令。
3. 按 Deploy。未設定 Supabase 亦可部署成示範版。
4. 確認 vercel.app 網址前台和 /admin 都可開啟後，才進行正式接駁。勿把本機示範模式當作正式 CMS。
5. 企業商業用途請確認 Vercel 方案條款及費用。

## 連接 Supabase（稍後）
1. 建立 Supabase Project。SQL Editor 執行 supabase/schema.sql **一次**，建立表、權限、公開素材 bucket。
2. 可執行 supabase/seed.sql 加入示例；亦可在後台自行建立真實資料。
3. Authentication > Users 建立自己的使用者（Email/Password），確認電郵；不要公開開放註冊。複製其 User UID。在 SQL Editor 執行：
```sql
insert into public.admin_users(user_id) values ('你的使用者 UUID');
```
4. 在 Vercel Project > Settings > Environment Variables 新增：
   - NEXT_PUBLIC_SUPABASE_URL：Project URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY：公開 anon / publishable key
   請勿使用 service_role 或 secret key，亦勿提交 .env.local 至 GitHub。
5. Redeploy。/admin 將要求 Supabase 登入及管理員權限；一般訪客只能讀取已發佈內容。後台設定可選擇匯入同一網域、同一瀏覽器的示範內容（如使用過），匯入前應備份雲端資料，注意匯入會覆寫同 ID 內容。示範檔案會重新上載到 Storage。不匯入示範查詢。
6. 測試管理員與非管理員登入、無登入讀取、上載、發佈、草稿、預約發佈、聯絡表格和查詢讀取權限。此交付沒有實際 Supabase 帳戶，SQL及正式雲端流程仍需驗證。
7. 正式上線前建議為聯絡表格接駁 CAPTCHA、限流及伺服器端驗證（目前只實作基本資料長度驗證及 RLS），以及按私隱政策設定資料保留期限。

## GoDaddy 自訂網域
Vercel Project > Settings > Domains 加入 decolifestudio.com 及 www.decolifestudio.com。依 Vercel 當時顯示的 A/CNAME 記錄，到 GoDaddy DNS Management 更新對應主機記錄；保留無關的 MX/TXT 等電郵記錄。選擇主網域及 www 轉址，等待 DNS 驗證及 HTTPS 憑證。不要假設固定 IP 或 CNAME，必須使用該專案顯示的值。

## 目前範圍
- 已實作前台、管理介面、瀏覽器示範模式及預留真實 Supabase 連接層。
- 尚未真實部署、未修改 DNS、未連接或測試 Supabase 雲端。
- 未實作訪客分析、電郵通知、密碼重設介面、圖片自動壓縮、影片嵌入、動態每項 SEO 路由、付款、完整報名/預約系統；詳情以視窗顯示而非獨立 URL。
- 目前使用單一管理員權限角色。已發佈內容才供公開瀏覽，公開素材 bucket 不應放私人文件。真實聯絡及活動資料未提供。
- Supabase SQL 應於測試專案驗證，部署前檢查所有安全與權限政策。
