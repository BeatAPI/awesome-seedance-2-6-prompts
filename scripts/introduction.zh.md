画廊收录 8 条 Seedance 2.6 和 Flash 样片，另有 60 条 Seedance 2.5 样片供对照。对比动作连贯性时，可先看日系喜剧的左右手指令测试。对比口型时，可看 Flash 的 10 秒广告。

## 模型规格对照

| 模型 | Model ID | 状态 | 单次时长 | 分辨率（24 fps 原生音频） | 参考素材上限 | 任务类型与说明 |
| --- | --- | --- | --- | --- | --- | --- |
| [Seedance 2.6（旗舰 GA）](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) | `seedance-2.6` | **已上线** | **4–30 秒**（默认 `5`） | **720p / 1080p / 原生 4K**（无 `480p`） | **最多 50 份**（30 图 / 10 视频 / 10 音频） | 支持 `auto` / `reference` / `edit` / `extend` · 含原生音频同价 |
| [Seedance 2.6 Flash（Early Sale）](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | **已上线** | **4–30 秒**（默认 `5`） | **480p / 720p / 1080p** | **最多 20 份**（10 图 / 5 视频 / 5 音频） | 支持 `auto` / `reference` / `edit` / `extend` · 更快更省 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api) | `seedance-2.5` / `seedance-2.5-flash` | **已上线** | 4–30 秒 | **480p** / 720p / 1080p / 4K | 最多 50 份（30 图 / 10 视频 / 10 音频） | 需要 `480p` 低价草稿或 `draft` / `return_last_frame` 时选用 |
| [HappyWan](https://beatapi.io/happywan-api) | `happywan` | **已上线** | **4–45 秒** | 480p–1080p | **最多 70 份**（50 图 / 10 视频 / 10 音频） | 45 秒单镜头 / 70 份参考素材专属 |

## 12 档价格与失败退款

完整实时价目：[API pricing](https://beatapi.io/pricing) · 产品页：[Seedance 2.6 API](https://beatapi.io/seedance-2.6-api) · 接口文档：[Seedance 2.6](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) · [Seedance 2.6 Flash](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash)

| Model ID | 8 秒基准档位 | BeatAPI 实价（USD） | 折合单秒 | 参考视频加价 / 增减步长 |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8 秒 · `720p` | **$1.570248** | `~$0.196/s` | N/A |
| `seedance-2.6` | 8 秒 · `720p_v2v`（含 8 秒参考视频） | **$1.88496** | N/A | `±$0.117504 / 参考视频秒` |
| `seedance-2.6` | 8 秒 · `1080p` | **$3.876984** | `~$0.485/s` | N/A |
| `seedance-2.6` | 8 秒 · `1080p_v2v`（含 8 秒参考视频） | **$4.61538** | N/A | `±$0.287712 / 参考视频秒` |
| `seedance-2.6` | 8 秒 · `4K` | **$6.2532** | `~$0.782/s` | N/A |
| `seedance-2.6` | 8 秒 · `4K_v2v`（含 8 秒参考视频） | **$7.73388** | N/A | `±$0.482112 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `480p` | **$0.315005** | `~$0.0394/s` | N/A |
| `seedance-2.6-flash` | 8 秒 · `720p` | **$0.653112** | `~$0.0816/s` | N/A |
| `seedance-2.6-flash` | 8 秒 · `480p_v2v`（含 8 秒参考视频） | **$0.386694** | N/A | `±$0.024106 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `720p_v2v`（含 8 秒参考视频） | **$0.77616** | N/A | `±$0.048384 / 参考视频秒` |
| `seedance-2.6-flash` | 8 秒 · `1080p` | **$1.313172** | `~$0.1641/s` | N/A |
| `seedance-2.6-flash` | 8 秒 · `1080p_v2v`（含 8 秒参考视频） | **$1.55925** | N/A | `±$0.0972 / 参考视频秒` |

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
- **需要 45 秒单镜头或 70 份参考素材？** 这两项上限属于 **HappyWan**（`happywan`，45 秒 / 70 份参考），不属于 Seedance 2.6 规格。
