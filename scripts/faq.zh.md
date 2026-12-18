## FAQ

### 这些样片都是 Seedance 2.6 生成的吗？

顶部置顶的 **8 条** 为经抽帧与音视频核验的 **Seedance 2.6 & Seedance 2.6 Flash 真实首测作品**（含多条 2.6 vs 2.5 同词同参考横向实测），下方附带 **60 条已核验的 Seedance 2.5 基线样片**（共 `68` 条），每张卡均保留原作者原帖与完整提示词，可直接通过 BeatAPI 现网 `seedance-2.6` / `seedance-2.6-flash` 接口复现。

### Seedance 2.6 和 Seedance 2.6 Flash 在 BeatAPI 上的实时规格、端点与价格是什么？

**`seedance-2.6`**（旗舰 GA）与 **`seedance-2.6-flash`**（Early Sale）均已在 BeatAPI **正式上线（LIVE）**，统一通过 `POST https://api.beatapi.io/v1/videos/tasks` 创建任务、`GET https://api.beatapi.io/v1/tasks/{task_id}` 轮询状态、`POST https://api.beatapi.io/v1/files` 上传本地文件：

- **`seedance-2.6`**：**4–30 秒**（默认 `5`）、24 fps 原生音频同价、**`720p` / `1080p` / `4K`**（无 `480p`）、**最多 50 份参考素材**（30 图 / 10 视频 / 10 音频），支持 `task_type`（`auto` / `reference` / `edit` / `extend`）。限时上线价（较官方挂牌价直降 20% + 失败 100% 退款）：8 秒 `720p` **$1.570248**（`720p_v2v` **$1.88496**）、8 秒 `1080p` **$3.876984**（`1080p_v2v` **$4.61538**）、8 秒 `4K` **$6.2532**（`4K_v2v` **$7.73388**）。接口文档：[docs.beatapi.io/api-reference/video-api/seedance-2-6](https://docs.beatapi.io/api-reference/video-api/seedance-2-6)。
- **`seedance-2.6-flash`**：**4–30 秒**（默认 `5`）、24 fps 原生音频同价、**`720p` / `1080p`**（无 `480p`、无 `4K`）、**最多 20 份参考素材**（10 图 / 5 视频 / 5 音频），同样支持 `task_type`（`auto` / `reference` / `edit` / `extend`）。限时上线价（较官方挂牌价直降 20% + 失败 100% 退款）：8 秒 `720p` **$1.028304**（`720p_v2v` **$1.2474**）、8 秒 `1080p` **$2.563812**（`1080p_v2v` **$3.1185**）。接口文档：[docs.beatapi.io/api-reference/video-api/seedance-2-6-flash](https://docs.beatapi.io/api-reference/video-api/seedance-2-6-flash)。
- 产品页与完整价目：[beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · [beatapi.io/pricing](https://beatapi.io/pricing)。

### Seedance 2.6 支持 45 秒、70 份参考素材或 480p 吗？

不支持——**Seedance 2.6** 规格为 **4–30 秒**、最多 **50 份参考**（Flash 为 20 份）、分辨率 **720p 起步**（无 `480p`）。如需 **45 秒单镜头或 70 份参考素材**，请使用 BeatAPI 已上线的 **HappyWan**（`happywan`）；如需 **`480p`** 低价草稿或 `draft` / `return_last_frame` 字段，请使用已上线的 **Seedance 2.5 / 2.5 Flash**（`seedance-2.5` / `seedance-2.5-flash`）。

### 为什么有的视频卡片时长超过 30 秒？

卡片记录发布成片的总时长。例如对比测评可能拼接了两段 15 秒生成与评分卡，[晨练日记](./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md)则是将 30 秒首段和 15 秒续段剪成了 45 秒成片。

### 从哪里看提示词和原作者署名？

点「完整提示词」查看原文与出处，点作者名打开原帖。仓库工具采用 MIT 许可，提示词与媒体权利归原作者。[版权与署名](./LICENSE.md)
