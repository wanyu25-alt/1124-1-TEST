# PATCH-README｜v22.6.12（GitHub 目前）→ v22.6.13 美術改版第六階段（V9 素材）

- **更新前**：GitHub main 提交 `82e697a`（v22.6.12＋桑葚、休息注音，已部署）
- **更新後**：v22.6.13（建置 `20261129-NJ6`）
- **資料遷移**：不需要。學習紀錄、教材、設定都沒有改。
- **預設畫面不變**：新圖只在網址加 `?theme=nature` 時出現。

## 要上傳的網站檔案
| 檔案 | 說明 |
|---|---|
| `index.html` | P45：汽車／高鐵／飛機車體、腳踏車分層（車輪轉動）、高鐵組裝、手機一行進度；版本號 |
| `assets/themes/nature-journey/theme.css` | 第六階段樣式：新路面、車體位置、月台、飛機起飛、減少動態、手機一行進度 |
| `assets/themes/nature-journey/manifest.json` | 素材索引：13 張 V9 ready；6 張遠景／中景標為待重製（不載入） |
| `assets/themes/nature-journey/manifest-v9-audit.json` | V9 原始驗收紀錄（網站不讀取，留作紀錄） |
| `assets/themes/nature-journey/tracks/` | 新增 road、viaduct、runway；rail 換新（有碎石） |
| `assets/themes/nature-journey/vehicles/` | 新增 car、airplane、hsr-head、hsr-car、bicycle-body、兩個車輪；bicycle（紅色）、train-smoke 換新 |

開發用的檔案也一起上傳，不影響網站：`tests/`、`CHANGELOG.md`、`PROJECT-HANDOFF.md`、`DEVELOPMENT-ROADMAP.md`、`THEME-NATURE-STAGE6-REPORT.md`。

## 部署方式（GitHub Desktop）
1. 勾選全部變更（約 30 個檔案）。
2. Commit，例如「v22.6.13 V9 美術素材」。
3. Push origin。

## 更新後驗收
1. 等 1～2 分鐘，按 ⌘ + Shift + R 重新整理網站。
2. 一般網址：畫面和以前一樣。
3. 打開 `https://wanyu25-alt.github.io/1124-1-TEST/?theme=nature`，五種交通工具各練幾題：
   - 腳踏車是紅色，前進時輪子會轉。
   - 汽車在馬路上，高鐵在高架橋上，飛機會從跑道慢慢爬升。
   - 火車的鐵軌有碎石。
4. 用手機直式打開預覽網址：上方進度只有一行，看得到交通工具，答題不用捲動。
5. 按左下角「回到原本畫面」，全部恢復。

## 測試結果
- jsdom：1821 通過／10 失敗（和修改前相同，是測試環境缺少舊版樣本檔）。
- e2e：**723 通過／0 失敗**，包含新增的 `tests/e2e/theme-nature-stage6.js` 21 項。
