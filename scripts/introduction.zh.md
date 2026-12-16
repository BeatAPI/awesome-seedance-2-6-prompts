**2026 年 12 月 16 日火山引擎 FORCE 大会已正式发布 Seedance 2.6（首次官方确认 Seedance 2.6 Flash 版本，并预告 Seedance 3.0 将于 2027 年初推出）· 官方 API 即将上线 · 现可先用 BeatAPI 已上线的 Seedance 2.5 与 HappyWan 45 秒基线实测对照。**

以下 60 条均为带原作者署名与完整提示词的 Seedance 2.5 基线样片。Seedance 2.6 / 2.6 Flash 公开 API 模型 ID 与正式报价将于 API 开放后第一时间同步更新；在此之前，可先选定固定镜头在 Seedance 2.5 与 HappyWan 上建立基线，便于 2.6 API 上线当天同条件复测。

## HappyWan vs Seedance 2.5 vs Seedance 2.6 规格对照（2026-12-16）

| 模型 | 12 月 16 日状态 | 单次最长生成 | 参考素材上限 | 可调用的模型 ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | 30 秒 | 30 图＋10 视频＋10 音频 | `seedance-2.5` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | 45 秒 | 50 图＋10 视频＋10 音频 | `happywan` |
| [Seedance 2.6 & 2.6 Flash](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | 12-16 火山引擎 FORCE 官宣 · API 即将上线 | 45 秒一镜到底（官宣） | 70 参考素材（API 细分配额待公开） | 即将上线（待公布） |

## 如何用同一条提示词做对照

- **45 秒一镜到底**。画出摄影机起点、转向与终点。在 HappyWan 长镜头中记下首次意外跳切的时间。和 Seedance 2.5 同条件比较时，两端使用相同片长，控制在 30 秒以内。
- **单镜头 70 个参考素材**。给人物、服装、布景和声音的素材分别编号。先用两端都支持的少量素材做对照，再单独用 HappyWan 测试满配输入，待 Seedance 2.6 / 2.6 Flash API 开放后同提示词复测。
- **跨风格角色一致性**。选一张角色脸和一件标志性配饰，检查从写实变成动画时哪些特征保留下来，用于 2.6 上线后的同题横向验证。
