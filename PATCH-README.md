# PATCH-README｜v22.6.9（GitHub 目前）→ v22.6.10 美術改版第四階段（V7 素材）

- **更新前**：GitHub main 提交 `ed8c758`（v22.6.9，已部署）
- **更新後**：v22.6.10（建置 `20261128-NJ4`）
- **資料遷移**：沒有。預設畫面不變。

## 要上傳的網站檔案
| 檔案 | 說明 |
|---|---|
| `index.html` | P43：預覽主題的功能圖示與獎勵圖 |
| `assets/themes/nature-journey/theme.css` | 圖示與獎勵圖樣式 |
| `assets/themes/nature-journey/manifest.json` | 素材狀態更新 |
| `assets/themes/nature-journey/manifest-v7-audit.json` | V7 驗收紀錄（新增） |
| `assets/themes/nature-journey/icons/*.svg` | 12 個功能圖示（新增） |
| `assets/themes/nature-journey/rewards/*.png` | 5 張獎勵圖（新增） |

開發用的檔案也一起上傳，不影響網站：`tests/`、文件。

## 部署方式（GitHub Desktop）
1. 勾選全部變更。
2. Commit，例如「v22.6.10 圖示與獎勵圖」。
3. Push origin。

## 更新後驗收
見 `THEME-NATURE-STAGE4-REPORT.md` 第 6 節。

## 測試結果
- jsdom：1821 通過／10 失敗（和修改前相同，是測試環境缺少舊版樣本檔）。
- e2e：678 通過／0 失敗，包含新增的 `theme-nature-stage4.js` 15 項。
- 尚未在 iPad、iPhone 上看過預覽。
