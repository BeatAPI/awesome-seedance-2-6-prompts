**渠道伙伴预告追踪 · 2026 年 12 月 11 日**。这 60 条 Seedance 2.5 基线样片都附有提示词记录。要测长镜头里的角色一致性，可以选一张脸或一件配饰，从第一帧跟到最后一帧，看细节在哪一刻发生变化。

12 月 10 日，Renoise 以 Seedance 2.6 名义预告了 45 秒长镜头、70 份参考素材和跨风格角色一致性。字节跳动的最终命名和公开 API 模型 ID 仍待确认。[Renoise 预告原帖](https://x.com/renoiseai/status/2131021912281338347)

## HappyWan vs Seedance 2.6 规格对照

| 模型 | 12 月 11 日状态 | 单次最长生成 | 参考素材上限 | 可调用的模型 ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | 30 秒 | 30 图＋10 视频＋10 音频 | `seedance-2.5` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | BeatAPI 已上线 | 45 秒 | 50 图＋10 视频＋10 音频 | `happywan` |
| [Seedance 2.6](https://x.com/renoiseai/status/2131021912281338347) | 渠道伙伴预告 | 预告 45 秒 | 预告 70 个，各类型配额待确认 | 待官方公布 |

## 如何用同一条提示词做对照

- **45 秒一镜到底**。画出摄影机起点、转向与终点。在 HappyWan 长镜头中记下首次意外跳切的时间。和 Seedance 2.5 同条件比较时，两端使用相同片长，控制在 30 秒以内。
- **单镜头 70 个参考素材**。给人物、服装、布景和声音的素材分别编号。先用两端都支持的少量素材做对照，再单独用 HappyWan 测试满配输入。
- **跨风格角色一致性**。选一张角色脸和一件标志性配饰，检查从写实变成动画时哪些特征保留下来。这里提供基线样片，2.6 的实际表现仍待验证。
