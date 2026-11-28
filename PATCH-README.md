# PATCH-README｜v22.6.10（GitHub 目前）→ v22.6.11 美術改版第五階段（V8 腳踏車與火車）

- **更新前**：GitHub main 提交 `7136b7d`（v22.6.10，已部署）
- **更新後**：v22.6.11（建置 `20261128-NJ5`）
- **資料遷移**：沒有。預設畫面不變。

## 要上傳的網站檔案
| 檔案 | 說明 |
|---|---|
| `index.html` | P44：腳踏車與火車的背景、路面、交通工具圖片 |
| `assets/themes/nature-journey/theme.css` | 圖層、路面、交通工具、蒸汽樣式 |
| `assets/themes/nature-journey/manifest.json` | 素材狀態更新 |
| `assets/themes/nature-journey/manifest-v8-audit.json` | V8 驗收紀錄（新增） |
| `assets/themes/nature-journey/backgrounds/*.webp` | 4 張背景（新增） |
| `assets/themes/nature-journey/tracks/*.webp` | 小徑、鐵軌（新增） |
| `assets/themes/nature-journey/vehicles/*.webp` | 腳踏車、火車頭、車廂、蒸汽（新增） |

開發用的檔案也一起上傳，不影響網站：`tests/`、文件。

## 部署方式（GitHub Desktop）
1. 勾選全部變更。
2. Commit，例如「v22.6.11 腳踏車與火車圖片」。
3. Push origin。

## 更新後驗收
見 `THEME-NATURE-STAGE5-REPORT.md` 第 8 節。

## 測試結果
- jsdom：1821 通過／10 失敗（和修改前相同，是測試環境缺少舊版樣本檔）。
- e2e：694 通過／0 失敗，包含新增的 `theme-nature-stage5.js` 16 項。
- 尚未在 iPad、iPhone 上看過預覽。
