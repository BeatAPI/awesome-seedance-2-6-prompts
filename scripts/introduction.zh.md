**2026 年 12 月 16 日火山引擎 FORCE 大会官宣 Seedance 2.6（旗舰）与 Seedance 2.6 Flash（Early Sale）· 已对齐 BytePlus ModelArk 官方最新规格（4–30 秒 · 720p / 1080p / 原生 4K · 最高 50 / 20 份参考 · 取消 480p）· 顶部置顶 8 条真实 Seedance 2.6 & 2.6 Flash 首测大片 + 60 条 Seedance 2.5 基线 · BeatAPI 网关接入状态：即将上线（Coming soon）。**

顶部优先展示 8 条经抽帧与音视频核验的 **Seedance 2.6 & 2.6 Flash 真实首测案例**（30 秒 1080p 5 图绑定港风宗师打戏 + 41 秒 Seedance 2.6 vs 2.5 同图同词悬崖多风格对比 + 30 秒 10 镜头动画武打自由提示词 vs Seedance 语法实测对比 + 25 秒 23 节点多参考西部酒馆对峙：7 角色 + 3 声纹 + 武器 + 3D 站位图实测 + 30 秒 2002 高考后的夏天手持 MiniDV 怀旧录像 5 段时间戳分镜与中文原生对白 + 首条实测 **Seedance 2.6 Flash** 案例：10 秒 9:16 1987 复古科幻镀铬机械推销员电视广告一镜到底与原生英文口型对话 + 30 秒 60fps 暗黑奇幻斗兽场双女主角色锁定 20+ 镜头史诗决战与原生战场音效 + 40 秒 1080p 日系实拍物理喜剧 10 项左右手与动作顺序压力测试：同脸/体/声参考一发直出对比，Seedance 2.6 拿 10/10 满分对比 2.5 的 7/10），下方同步保留 **60 条带原作者署名与完整提示词的 Seedance 2.5 基线样片**。

## BytePlus ModelArk 官方最新规格 & BeatAPI 现网基线对照（2026-12-18）

| 模型 | BeatAPI 状态 | 单次时长 | 分辨率（24 fps 原生音频） | 参考素材上限 | BytePlus 官方参考价（无视频输入）/ 现网 ID |
| --- | --- | --- | --- | --- | --- |
| [Seedance 2.6（旗舰）](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | 即将上线（Coming soon） | **4–30 秒** | **720p / 1080p / 原生 4K**（取消 480p） | **最多 50 份**（30 图 / 10 视频 / 10 音频）+ Video Edit & Extend | BytePlus `dreamina-seedance-2-6-261215`（720p `~$0.244/s` · 1080p `~$0.603/s` · 4K `~$0.972/s`）· BeatAPI 零售价待公布 |
| [Seedance 2.6 Flash（Early Sale）](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | 即将上线（Coming soon） | **4–30 秒** | **720p / 1080p**（新增 1080p，取消 480p） | **最多 20 份**（10 图 / 5 视频 / 5 音频） | BytePlus `dreamina-seedance-2-6-flash-261215`（720p `~$0.160/s` · 1080p `~$0.399/s`）· BeatAPI 零售价待公布 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | 最长 30 秒 | 保留 **480p** 低价草稿 + 720p / 1080p | 最多 50 份（30 图 / 10 视频 / 10 音频） | 现网可调用：`seedance-2.5` / `seedance-2.5-flash` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | **最长 45 秒** | 720p / 1080p | **最多 70 份**（50 图 / 10 视频 / 10 音频） | 现网可调用：`happywan`（45 秒 / 70 参考专属；4–45 秒另可选 [Kling 4.5 Preview](https://beatapi.io/kling-4.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts)） |

## 如何用同一条提示词做对照

- **原生 4K 与 4–30 秒多参考终剪（最高 50 份）**：给人物、服装、场景与声纹编号（最多 30 图 + 10 视频 + 10 音频），在 Seedance 2.6（支持 Video Edit 与 Video Extend）开放后与现网 `seedance-2.5` 同条件复测。
- **快跑 1080p（2.6 Flash 最高 20 份）vs 480p 低价草稿（2.5）**：Seedance 2.6 / 2.6 Flash 均已取消 `480p`，快跑高分草稿用 2.6 Flash（Early Sale，720p/1080p，10 图/5 视频/5 音频）；若业务需要 `480p` 极致低价草稿，继续使用现网 `seedance-2.5` / `seedance-2.5-flash`。
- **需要 45 秒单镜头或 70 份参考素材？** 这两项上限属于 BeatAPI 已上线的 **HappyWan**（`happywan`，45 秒 / 70 份参考）以及 **Kling 4.5 Preview**（`4–45s`），不属于 Seedance 2.6 规格。
