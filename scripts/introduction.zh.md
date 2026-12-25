**Seedance 2.6 与 Flash 均支持 4–30 秒。旗舰版最高 4K，Flash 提供 480p 至 1080p。**

顶部优先展示 8 条经抽帧与音视频核验的 **Seedance 2.6 & 2.6 Flash 真实首测案例**（30 秒 1080p 5 图绑定港风宗师打戏 + 41 秒 Seedance 2.6 vs 2.5 同图同词悬崖多风格对比 + 30 秒 10 镜头动画武打自由提示词 vs Seedance 语法实测对比 + 25 秒 23 节点多参考西部酒馆对峙：7 角色 + 3 声纹 + 武器 + 3D 站位图实测 + 30 秒 2002 高考后的夏天手持 MiniDV 怀旧录像 5 段时间戳分镜与中文原生对白 + 首条实测 **Seedance 2.6 Flash** 案例：10 秒 9:16 1987 复古科幻镀铬机械推销员电视广告一镜到底与原生英文口型对话 + 30 秒 60fps 暗黑奇幻斗兽场双女主角色锁定 20+ 镜头史诗决战与原生战场音效 + 40 秒 1080p 日系实拍物理喜剧 10 项左右手与动作顺序压力测试：同脸/体/声参考一发直出对比，Seedance 2.6 拿 10/10 满分对比 2.5 的 7/10），下方同步保留 **60 条带原作者署名与完整提示词的 Seedance 2.5 基线样片**。

## BeatAPI 现网 LIVE 规格对照

| 模型 | BeatAPI Model ID | 状态 | 单次时长 | 分辨率（24 fps 原生音频） | 参考素材上限 | 任务类型与说明 |
| --- | --- | --- | --- | --- | --- | --- |
| [Seedance 2.6（旗舰 GA）](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) | `seedance-2.6` | **已上线（LIVE）** | **4–30 秒**（默认 `5`） | **720p / 1080p / 原生 4K**（无 `480p`） | **最多 50 份**（30 图 / 10 视频 / 10 音频） | 支持 `auto` / `reference` / `edit` / `extend` · 含原生音频同价 |
| [Seedance 2.6 Flash（Early Sale）](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | **已上线（LIVE）** | **4–30 秒**（默认 `5`） | **480p / 720p / 1080p** | **最多 20 份**（10 图 / 5 视频 / 5 音频） | 支持 `auto` / `reference` / `edit` / `extend` · 更快更省 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts) | `seedance-2.5` / `seedance-2.5-flash` | **已上线（LIVE）** | 4–30 秒 | **480p** / 720p / 1080p / 4K | 最多 50 份（30 图 / 10 视频 / 10 音频） | 需要 `480p` 低价草稿或 `draft` / `return_last_frame` 时选用 |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts) | `happywan` | **已上线（LIVE）** | **4–45 秒** | 480p–1080p | **最多 70 份**（50 图 / 10 视频 / 10 音频） | 45 秒单镜头 / 70 份参考素材专属 |

## BeatAPI 实时 12 档上线价（ 失败 100% 退款）

完整实时价目：[beatapi.io/pricing](https://beatapi.io/pricing) · 产品页：[beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · 接口文档：[Seedance 2.6](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) · [Seedance 2.6 Flash](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash)

| Model ID | 8 秒基准档位 | BeatAPI 实价（USD） | 折合单秒 | 参考视频加价 / 增减步长 |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8 秒 · `720p` | **$1.570248** | `~$0.196/s` | — |
| `seedance-2.6` | 8 秒 · `720p_v2v`（含 8 秒参考视频） | **$1.88496** | — | `±$0.117504 / 参考视频秒` |
| `seedance-2.6` | 8 秒 · `1080p` | **$3.876984** | `~$0.485/s` | — |
| `seedance-2.6` | 8 秒 · `1080p_v2v`（含 8 秒参考视频） | **$4.61538** | — | `±$0.287712 / 参考视频秒` |
| `seedance-2.6` | 8 秒 · `4K` | **$6.2532** | `~$0.782/s` | — |
| `seedance-2.6` | 8 秒 · `4K_v2v`（含 8 秒参考视频） | **$7.73388** | — | `±$0.482112 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `480p` | **$0.315005** | `~$0.0394/s` | — |
| `seedance-2.6-flash` | 8 秒 · `720p` | **$0.653112** | `~$0.0816/s` | — |
| `seedance-2.6-flash` | 8 秒 · `480p_v2v`（含 8 秒参考视频） | **$0.386694** | — | `±$0.024106 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `720p_v2v`（含 8 秒参考视频） | **$0.77616** | — | `±$0.048384 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `1080p` | **$1.313172** | `~$0.1641/s` | — |
| `seedance-2.6-flash` | 8 秒 · `1080p_v2v`（含 8 秒参考视频） | **$1.55925** | — | `±$0.0972 / 参考视频秒` |

## 快速调用（`curl`）

通过 `POST https://api.beatapi.io/v1/videos/tasks` 创建任务，轮询 `GET https://api.beatapi.io/v1/tasks/{task_id}` 获取成片（本地素材可先经 `POST https://api.beatapi.io/v1/files` 上传获取公网 URL）：

```bash
# 1. 创建 Seedance 2.6 任务（将 model 改为 "seedance-2.6-flash" 即可切 Flash）
TASK_ID=$(curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "seedance-2.6",
    "prompt": "Rain-soaked Kowloon alley at midnight, steady handheld tracking shot behind a tea master carrying a porcelain cup, neon reflections, 24fps native rain and footsteps audio.",
    "aspect_ratio": "16:9",
    "duration": 8,
    "resolution": "1080p",
    "generate_audio": true,
    "task_type": "auto"
  }' | jq -r '.data.id')

# 2. 轮询任务结果
curl -sS "https://api.beatapi.io/v1/tasks/${TASK_ID}" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## 如何用同一条提示词做对照

- **原生 4K 与 4–30 秒多参考终剪（最高 50 份）**：给人物、服装、场景与声纹编号（最多 30 图 + 10 视频 + 10 音频），直接用现网 `seedance-2.6`（支持 `task_type`: `auto` / `reference` / `edit` / `extend`）与 `seedance-2.5` 同条件复测。
- Flash 支持 480p 草稿，最多 20 份参考素材。
- **需要 45 秒单镜头或 70 份参考素材？** 这两项上限属于 BeatAPI 已上线的 **HappyWan**（`happywan`，45 秒 / 70 份参考），不属于 Seedance 2.6 规格。
