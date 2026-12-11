# Seedance 2.6 提示词与长镜头对照库

[English](./README.md)

<img src="./assets/readme-hero.webp" width="100%" alt="Seedance 2.6 预告规格追踪，画面取自 Seedance 2.5 基线样片" />

**Pre-Release / Partner Teaser Tracker · 2026 年 12 月 11 日**。想判断长镜头里的角色是否走样，可以先选一条片子，记下第一帧的人物轮廓和服装细节，再拖到最后一帧对照。下面的 60 条样片全部来自 **Seedance 2.5**。

截至 12 月 11 日，预告原帖的浏览量已超过 20.45 万。12 月 10 日晚，渠道伙伴 Renoise 以 Seedance 2.6 名义发布预告，并邀请创作者申请 Early Access。字节跳动最终可能采用 Seedance 2.6 或 Seedance 3.0 的命名，2.6 的公开 API ID 仍待官宣。本库追踪 Renoise 预告与 HappyWan 的对照；另一个[命名追踪仓](https://github.com/BeatAPI/awesome-seedance-3-prompts)保留 Seedance 3.0 线索。[Renoise 预告原帖](https://x.com/renoiseai/status/2131021912281338347)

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

[浏览 Seedance 2.5 官网画廊](https://beatapi.io/seedance-2-5-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) · [下载完整目录](./data/cases.json)

## 按题材看片

点击预览播放 WebM，点击标题查看原提示词、创作者原帖和提示词出处。时长指发布成片的长度，部分成片经过剪辑。
