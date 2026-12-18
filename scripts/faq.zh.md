## FAQ

### 这些样片都是 Seedance 2.6 生成的吗？

顶部置顶的 **8 条** 为经抽帧与音视频核验的 **Seedance 2.6 & Seedance 2.6 Flash 真实首测作品**（含多条 2.6 vs 2.5 同词同参考横向实测），下方附带 **60 条已核验的 Seedance 2.5 基线样片**（共 `68` 条），每张卡均保留原作者原帖与完整提示词。

### Seedance 2.6 和 Seedance 2.6 Flash 的官方规格与 BeatAPI 状态是什么？

依据 BytePlus ModelArk 官方文档：**Seedance 2.6**（`dreamina-seedance-2-6-261215`）支持 **4–30 秒**、24 fps 原生音频、**720p / 1080p / 原生 4K**（已取消 480p）、**最多 50 份参考素材**（30 图 / 10 视频 / 10 音频）以及 **Video Edit 与 Video Extend**（BytePlus 无视频输入官价参考：720p `~$0.244/s`、1080p `~$0.603/s`、4K `~$0.972/s`）。**Seedance 2.6 Flash**（`dreamina-seedance-2-6-flash-261215`，Early Sale 档位）支持 **4–30 秒**、**720p / 1080p**（新增 1080p、取消 480p）与 **最多 20 份参考素材**（10 图 / 5 视频 / 5 音频，BytePlus 官价参考 720p `~$0.160/s`、1080p `~$0.399/s`）。BeatAPI 网关接入与零售定价当前仍为 **Coming soon**，可在 [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) 跟踪最新上线状态。

### Seedance 2.6 支持 45 秒、70 份参考素材或 480p 吗？

不支持——**Seedance 2.6** 规格为 **4–30 秒**、最多 **50 份参考**（Flash 为 20 份）、分辨率 **720p 起步**（已取消 480p）。如需 **45 秒单镜头或 70 份参考素材**，请使用 BeatAPI 已上线的 **HappyWan**（`happywan`；4–45 秒另可选 **Kling 4.5 Preview**）；如需 **480p** 低价草稿，请使用已上线的 **Seedance 2.5 / 2.5 Flash**。

### 为什么有的视频卡片时长超过 30 秒？

卡片记录发布成片的总时长。例如对比测评可能拼接了两段 15 秒生成与评分卡，[晨练日记](./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md)则是将 30 秒首段和 15 秒续段剪成了 45 秒成片。

### 从哪里看提示词和原作者署名？

点「完整提示词」查看原文与出处，点作者名打开原帖。仓库工具采用 MIT 许可，提示词与媒体权利归原作者。[版权与署名](./LICENSE.md)
