<p align="center"><a href="https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts"><img src="./assets/readme-hero.webp" alt="Awesome Seedance 2.6 Prompts" width="100%" /></a></p>

# Awesome Seedance 2.6 Prompts

[Seedance 2.6 prompt gallery](./prompts)

| Model | 720p · 8s, no video input | Best for |
|---|---:|---|
| [Seedance 2.6 Flash](https://beatapi.io/seedance-2.6-flash-api) | $0.653112 | Iterating on shots at 58.4% less than standard |
| [Seedance 2.6](https://beatapi.io/seedance-2.6-api) | $1.570248 | Complex scenes with up to 50 references |
| [Muse Video 2](https://beatapi.io/muse-video-2-api) | $0.08 | Low-cost draft clips |

[Flash API guide](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) · Flash costs about $0.0394/s at 480p, $0.0816/s at 720p and $0.1641/s at 1080p.

[Plan an 8-second ad on $5 (YouTube, 2:34)](https://www.youtube.com/watch?v=9qq0oqrYEpY) · [Send a cURL request (DEV)](https://dev.to/beatapi_io/seedance-26-flash-api-3-tier-video-pricing-0315-13138s-curl-setup-production-routing-5fh7) · [Budget for 100 clips (Hashnode)](https://vogueai.hashnode.dev/seedance-2-6-flash-api-cost-architecture-running-100-8-second-ads-across-480p-720p-1080p)

> **[Seedance 2.6 API (LIVE · 20% Off)](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-seedance-2-6-api) & [2.6 API Docs](https://beatapi.io/docs/api-reference/video-api/seedance-2-6?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-seedance-2-6-docs) · [2.6 Flash Docs](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-seedance-2-6-flash-docs) · [Live Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-pricing) · [HappyWan 45s](https://beatapi.io/happywan-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-happywan) · [Seedance 2.5 API](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-seedance-api) · [Live HF Gradio + MCP Explorer](https://huggingface.co/spaces/karmen-beatapi/seedance-2-6-mcp?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-hf-explorer) · [Hugging Face Dataset](https://huggingface.co/datasets/karmen-beatapi/seedance-2-6-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-header-hf-dataset)**

[简体中文](./README.zh-CN.md)

[![Seedance 2.6 API Preview: How to Plan a 45-Second One-Take Ad](https://i.ytimg.com/vi/Thd2qcbYQK4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Thd2qcbYQK4)

**Watch & Listen (3:24 Walkthrough):** [YouTube (EN)](https://www.youtube.com/watch?v=Thd2qcbYQK4) / [日本語](https://www.youtube.com/watch?v=rcHOnrPj8CI) / [한국어](https://www.youtube.com/watch?v=SFbOhdvuQsA) / [Русский](https://www.youtube.com/watch?v=OBXK47Q3D80) / [VK Video](https://vkvideo.ru/video-243276986_456239037) · [Listen on Spotify (EP06)](https://open.spotify.com/episode/4YN3aCLXKOWS7ooVe0VbcF) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-agent-gateway-brief/id6845423699) · [Seedance 2.6 Guide (GitBook)](https://wmhub.gitbook.io/beatapi/model-guides/seedance-2-6-api-preview-45s-one-take-guide)

**Both models support 4–30 seconds. Seedance 2.6 reaches 4K. Flash runs from 480p to 1080p.**

Start with **8 verified Seedance 2.6 & 2.6 Flash showcases** pinned at the top (a 30s 1080p 5-reference Hong Kong martial-arts short + a 41s side-by-side Seedance 2.6 vs 2.5 multi-style cliff battle benchmark + a 30s 10-shot Taekwondo vs. Pencak Silat anime fight comparing free-form vs. Seedance syntax prompts + a 25s 23-node multi-reference Western saloon standoff testing 7 character sheets, 3 voices, weapons & 3D blocking + a 30s 2002 post-Gaokao nostalgic MiniDV home video with 5 timestamped scene beats, Mandarin native dialogue & wired-headphone physical continuity + a verified **Seedance 2.6 Flash** 10s 9:16 1987 Verhoeven-style animatronic robot salesman TV commercial one-take with synchronized English dialogue + a 30s 60fps dark-fantasy colosseum duel locking two distinct warriors, weapons & arena lighting across 20+ timecoded cinematic shots with native battle audio + a 40s 1080p side-by-side Japanese live-action physical comedy benchmark testing 10 overlapping left/right & sequence instructions with face/body/voice references where Seedance 2.6 scores 10/10 vs 2.5’s 7/10), followed by **60 attributed Seedance 2.5 baseline clips** with full creator prompts.

## Live BeatAPI Specs & Model Comparison

| Model | BeatAPI Model ID | Status | Duration | Resolution (24 fps native audio) | Max Reference Inputs | Task Types & Notes |
| --- | --- | --- | --- | --- | --- | --- |
| [Seedance 2.6 (Flagship GA)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) | `seedance-2.6` | **LIVE** | **4–30s** (default `5`) | **720p / 1080p / Native 4K** (no `480p`) | **Up to 50** (30 img / 10 vid / 10 aud) | `auto` / `reference` / `edit` / `extend` · native audio included |
| [Seedance 2.6 Flash (Early Sale)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | **LIVE** | **4–30s** (default `5`) | **480p / 720p / 1080p** | **Up to 20** (10 img / 5 vid / 5 aud) | `auto` / `reference` / `edit` / `extend` · faster, lower-cost 2.6 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts) | `seedance-2.5` / `seedance-2.5-flash` | **LIVE** | 4–30s | **480p** / 720p / 1080p / 4K | Up to 50 (30 img / 10 vid / 10 aud) | Use for `480p` budget drafts or `draft` / `return_last_frame` workflows |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts) | `happywan` | **LIVE** | **4–45s** | 480p–1080p | **Up to 70** (50 img / 10 vid / 10 aud) | Use for 45s single takes or 70-reference workloads |

## Live BeatAPI Launch Pricing (100% Refunded on Failed Tasks)

Full live catalog: [beatapi.io/pricing](https://beatapi.io/pricing) · Product page: [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · Docs: [Seedance 2.6](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) · [Seedance 2.6 Flash](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash)

| Model | Spec (8s Reference) | BeatAPI Price (USD) | Approx. Per-Sec | Reference Video Surcharge / Delta |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8s · `720p` | **$1.570248** | `~$0.196/s` | — |
| `seedance-2.6` | 8s · `720p_v2v` (with 8s ref video) | **$1.88496** | — | `±$0.117504 / ref video sec` |
| `seedance-2.6` | 8s · `1080p` | **$3.876984** | `~$0.485/s` | — |
| `seedance-2.6` | 8s · `1080p_v2v` (with 8s ref video) | **$4.61538** | — | `±$0.287712 / ref video sec` |
| `seedance-2.6` | 8s · `4K` | **$6.2532** | `~$0.782/s` | — |
| `seedance-2.6` | 8s · `4K_v2v` (with 8s ref video) | **$7.73388** | — | `±$0.482112 / ref video sec` |
| `seedance-2.6-flash` | 8s · `480p` | **$0.315005** | `~$0.0394/s` | — |
| `seedance-2.6-flash` | 8s · `720p` | **$0.653112** | `~$0.0816/s` | — |
| `seedance-2.6-flash` | 8s · `480p_v2v` (with 8s ref video) | **$0.386694** | — | `±$0.024106 / ref video sec` |
| `seedance-2.6-flash` | 8s · `720p_v2v` (with 8s ref video) | **$0.77616** | — | `±$0.048384 / ref video sec` |
| `seedance-2.6-flash` | 8s · `1080p` | **$1.313172** | `~$0.1641/s` | — |
| `seedance-2.6-flash` | 8s · `1080p_v2v` (with 8s ref video) | **$1.55925** | — | `±$0.0972 / ref video sec` |

## Quickstart (`curl`)

Create a task via `POST https://api.beatapi.io/v1/videos/tasks` and poll `GET https://api.beatapi.io/v1/tasks/{task_id}` (upload local files first via `POST https://api.beatapi.io/v1/files`):

```bash
# 1. Create a Seedance 2.6 Flagship (or swap model to "seedance-2.6-flash") video task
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

# 2. Poll task status until completed
curl -sS "https://api.beatapi.io/v1/tasks/${TASK_ID}" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Three shots to benchmark

- **Native 4K & 4–30s flagship quality (up to 50 refs).** Prepare a numbered sheet of up to 30 images, 10 videos, and 10 audio tracks for `seedance-2.6` (with `task_type`: `auto` / `reference` / `edit` / `extend`), and compare against live `seedance-2.5` on the same 4–30s shot window.
- Use Flash for 480p drafts with up to 20 references.
- **Need 45-second single takes or 70 references?** Those limits belong to BeatAPI’s live **HappyWan** (`happywan`: up to 45s & 70 refs), not Seedance 2.6.

## Contents

- [Verified Seedance 2.6 & 2.6 Flash Live Cases (Pinned) (8)](#gallery-seedance-2-6-live)
- [Stories and films — 2.5 Baseline (32)](#gallery-stories-films)
- [Action and fantasy — 2.5 Baseline (15)](#gallery-action-fantasy)
- [Music and performance — 2.5 Baseline (4)](#gallery-music-performance)
- [Everyday life — 2.5 Baseline (9)](#gallery-vlog-social)

Select a still to play the video or a title to read the attributed prompt and reference sheets. Durations are published clip lengths. [Download the catalog](./data/cases.json).

<a name="gallery-seedance-2-6-live"></a>

### Verified Seedance 2.6 & 2.6 Flash Live Cases (Pinned)

<table>
<tr>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/not-a-drop-hk-rain-alley-tea-master-fight-274670/video-a8cf283dc4ce.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/not-a-drop-hk-rain-alley-tea-master-fight-274670/poster-316fab4ede17.webp" alt="Not a Drop — 1980s Hong Kong Rain Alley Tea Master Action" width="100%" /></a><br>
<a href="./prompts/not-a-drop-hk-rain-alley-tea-master-fight-274670.md"><strong>Not a Drop — 1980s Hong Kong Rain Alley Tea Master Action</strong></a><br>
<a href="https://x.com/MaAyyoub/status/2133274670426116439">@MaAyyoub</a> · <a href="./prompts/not-a-drop-hk-rain-alley-tea-master-fight-274670.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/not-a-drop-hk-rain-alley-tea-master-fight-274670/video-a8cf283dc4ce.mp4">Video</a><br>
<sub>Seedance 2.6 · 30s · 16:9 · Action &amp; Martial Arts</sub>
</td>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/sakura-crystal-wolf-cliff-battle-2-5-vs-2-6-348273/video-b7a09d991c69.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/sakura-crystal-wolf-cliff-battle-2-5-vs-2-6-348273/poster-a2c0e95e67da.webp" alt="Sakura vs Crystal Wolf — Hyper-Dense Multi-Style Cliff Battle (Seedance 2.6 vs 2.5)" width="100%" /></a><br>
<a href="./prompts/sakura-crystal-wolf-cliff-battle-2-5-vs-2-6-348273.md"><strong>Sakura vs Crystal Wolf — Hyper-Dense Multi-Style Cliff Battle (Seedance 2.6 vs 2.5)</strong></a><br>
<a href="https://x.com/akiyoshisan/status/2133348273918493025">@akiyoshisan</a> · <a href="./prompts/sakura-crystal-wolf-cliff-battle-2-5-vs-2-6-348273.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/sakura-crystal-wolf-cliff-battle-2-5-vs-2-6-348273/video-b7a09d991c69.mp4">Video</a><br>
<sub>Seedance 2.6 · 41s · 16:9 · Action &amp; Comparison</sub>
</td>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/taekwondo-vs-pencak-silat-10-shot-syntax-prompt-359017/video-89cbac7180aa.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/taekwondo-vs-pencak-silat-10-shot-syntax-prompt-359017/poster-233bd8defd51.webp" alt="Taekwondo vs. Pencak Silat — 30s 10-Shot Anime Fight (Free-Form vs Seedance Syntax Prompt)" width="100%" /></a><br>
<a href="./prompts/taekwondo-vs-pencak-silat-10-shot-syntax-prompt-359017.md"><strong>Taekwondo vs. Pencak Silat — 30s 10-Shot Anime Fight (Free-Form vs Seedance Syntax Prompt)</strong></a><br>
<a href="https://x.com/junwatu/status/2133359017414074541">@junwatu</a> · <a href="./prompts/taekwondo-vs-pencak-silat-10-shot-syntax-prompt-359017.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/taekwondo-vs-pencak-silat-10-shot-syntax-prompt-359017/video-89cbac7180aa.mp4">Video</a><br>
<sub>Seedance 2.6 · 30s · 135:152 · Action &amp; Prompt Engineering</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/western-saloon-23-node-multi-ref-standoff-534343/video-e9b185d6940a.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/western-saloon-23-node-multi-ref-standoff-534343/poster-aefdf1e8ddf5.webp" alt="Diamond Saloon — 25s Western Standoff (23-Node Multi-Reference Stress Test)" width="100%" /></a><br>
<a href="./prompts/western-saloon-23-node-multi-ref-standoff-534343.md"><strong>Diamond Saloon — 25s Western Standoff (23-Node Multi-Reference Stress Test)</strong></a><br>
<a href="https://x.com/foretyyt/status/2133534343318605871">@foretyyt</a> · <a href="./prompts/western-saloon-23-node-multi-ref-standoff-534343.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/western-saloon-23-node-multi-ref-standoff-534343/video-e9b185d6940a.mp4">Video</a><br>
<sub>Seedance 2.6 · 25s · 16:9 · Multi-Reference &amp; Cinema</sub>
</td>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/summer-2002-post-gaokao-minidv-home-video-644338/video-ff8afa197be9.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/summer-2002-post-gaokao-minidv-home-video-644338/poster-84b36037ba87.webp" alt="Summer of 2002 — 30s Post-Gaokao Nostalgic MiniDV Home Video (5-Beat Time-Blocked Prompt)" width="100%" /></a><br>
<a href="./prompts/summer-2002-post-gaokao-minidv-home-video-644338.md"><strong>Summer of 2002 — 30s Post-Gaokao Nostalgic MiniDV Home Video (5-Beat Time-Blocked Prompt)</strong></a><br>
<a href="https://x.com/BubbleBrain/status/2133644338244813129">@BubbleBrain</a> · <a href="./prompts/summer-2002-post-gaokao-minidv-home-video-644338.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/summer-2002-post-gaokao-minidv-home-video-644338/video-ff8afa197be9.mp4">Video</a><br>
<sub>Seedance 2.6 · 30s · 16:9 · Multi-Scene Storytelling &amp; Nostalgia</sub>
</td>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/1987-animatronic-robot-salesman-tv-commercial-flash-708084/video-ed21af679848.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/1987-animatronic-robot-salesman-tv-commercial-flash-708084/poster-4d81000ab208.webp" alt="1987 Satirical Sci-Fi TV Commercial — Practical Animatronic Robot Salesman (Seedance 2.6 Flash)" width="100%" /></a><br>
<a href="./prompts/1987-animatronic-robot-salesman-tv-commercial-flash-708084.md"><strong>1987 Satirical Sci-Fi TV Commercial — Practical Animatronic Robot Salesman (Seedance 2.6 Flash)</strong></a><br>
<a href="https://x.com/BrentLynch/status/2133708084124221596">@BrentLynch</a> · <a href="./prompts/1987-animatronic-robot-salesman-tv-commercial-flash-708084.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/1987-animatronic-robot-salesman-tv-commercial-flash-708084/video-ed21af679848.mp4">Video</a><br>
<sub>Seedance 2.6 Flash · 10s · 9:16 · Commercials &amp; Satirical Ads</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/dark-fantasy-colosseum-duel-character-locks-728306/video-687b3e6b2e12.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/dark-fantasy-colosseum-duel-character-locks-728306/poster-974f21bc38be.webp" alt="Dark-Fantasy Colosseum Duel — Dual Character-Locked 30s Multi-Shot Battle (Seedance 2.6)" width="100%" /></a><br>
<a href="./prompts/dark-fantasy-colosseum-duel-character-locks-728306.md"><strong>Dark-Fantasy Colosseum Duel — Dual Character-Locked 30s Multi-Shot Battle (Seedance 2.6)</strong></a><br>
<a href="https://x.com/GumVue/status/2133728306898116808">@GumVue</a> · <a href="./prompts/dark-fantasy-colosseum-duel-character-locks-728306.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/dark-fantasy-colosseum-duel-character-locks-728306/video-687b3e6b2e12.mp4">Video</a><br>
<sub>Seedance 2.6 · 30s · 16:9 · Action &amp; Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/japanese-physical-comedy-10-instruction-benchmark-776073/video-9d54ad52b6b7.mp4"><img src="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/japanese-physical-comedy-10-instruction-benchmark-776073/preview-ce504e890477.webp" alt="Japanese Live-Action Physical Comedy — 10-Step Left/Right &amp; Sequence Instruction Stress Test (Seedance 2.6 vs 2.5)" width="100%" /></a><br>
<a href="./prompts/japanese-physical-comedy-10-instruction-benchmark-776073.md"><strong>Japanese Live-Action Physical Comedy — 10-Step Left/Right &amp; Sequence Instruction Stress Test (Seedance 2.6 vs 2.5)</strong></a><br>
<a href="https://x.com/akiyoshisan/status/2133776073276191079">@akiyoshisan</a> · <a href="./prompts/japanese-physical-comedy-10-instruction-benchmark-776073.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/seedance-2-6/japanese-physical-comedy-10-instruction-benchmark-776073/video-9d54ad52b6b7.mp4">Video</a><br>
<sub>Seedance 2.6 · 40s · 16:9 · Stories &amp; Films</sub>
</td>
<td></td>
</tr>
</table>

<a name="gallery-stories-films"></a>

### Stories and films

<table>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/1970s-mediterranean-woman-documentary-685471/video-17bdf822c7c08f99.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/1970s-mediterranean-woman-documentary-685471.webp" alt="1970s Mediterranean Woman Documentary" width="100%" /></a><br>
<a href="./prompts/1970s-mediterranean-woman-documentary-685471.md"><strong>1970s Mediterranean Woman Documentary</strong></a><br>
<a href="https://x.com/hey_am_cherry/status/2083561941004685471">@hey_am_cherry</a> · <a href="./prompts/1970s-mediterranean-woman-documentary-685471.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/1970s-mediterranean-woman-documentary-685471/video-17bdf822c7c08f99.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 9:16 · Documentary</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/1977-boston-zombie-outbreak/video-f187c0447e900cb8.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/1977-boston-zombie-outbreak.webp" alt="1977 Boston Zombie Outbreak" width="100%" /></a><br>
<a href="./prompts/1977-boston-zombie-outbreak.md"><strong>1977 Boston Zombie Outbreak</strong></a><br>
<a href="https://x.com/Bou_bee/status/2083092357248106686">@Bou_bee</a> · <a href="./prompts/1977-boston-zombie-outbreak.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/1977-boston-zombie-outbreak/video-f187c0447e900cb8.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Story</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-second-ultra-realistic-multi-shot-candid-obse-683460/video-2ae8bcddcd348cca.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/30-second-ultra-realistic-multi-shot-candid-obse-683460.webp" alt="Seven Quiet Shots of a Woman and Her Cat" width="100%" /></a><br>
<a href="./prompts/30-second-ultra-realistic-multi-shot-candid-obse-683460.md"><strong>Seven Quiet Shots of a Woman and Her Cat</strong></a><br>
<a href="https://x.com/Naiknelofar788/status/2086463744314683460">@Naiknelofar788</a> · <a href="./prompts/30-second-ultra-realistic-multi-shot-candid-obse-683460.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-second-ultra-realistic-multi-shot-candid-obse-683460/video-2ae8bcddcd348cca.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Brand-Film</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-seconds-of-pure-cinematic-martial-arts-with-insane-camera-250284/video-34650623c3e9dcc3.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/30-seconds-of-pure-cinematic-martial-arts-with-insane-camera-250284.webp" alt="A Shaolin Monk Faces Four Stone Creatures" width="100%" /></a><br>
<a href="./prompts/30-seconds-of-pure-cinematic-martial-arts-with-insane-camera-250284.md"><strong>A Shaolin Monk Faces Four Stone Creatures</strong></a><br>
<a href="https://x.com/CharaspowerAI/status/2086830115527250284">@CharaspowerAI</a> · <a href="./prompts/30-seconds-of-pure-cinematic-martial-arts-with-insane-camera-250284.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-seconds-of-pure-cinematic-martial-arts-with-insane-camera-250284/video-34650623c3e9dcc3.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Music-Video</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/35-kling-974383/video-9cebefd0823c4131.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/35-kling-974383.webp" alt="Rooftop Parkour in Ancient Chang’an" width="100%" /></a><br>
<a href="./prompts/35-kling-974383.md"><strong>Rooftop Parkour in Ancient Chang’an</strong></a><br>
<a href="https://x.com/Langby2/status/2086385886451974383">@Langby2</a> · <a href="./prompts/35-kling-974383.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/35-kling-974383/video-9cebefd0823c4131.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/4-character-refs-short-435656/video-fc04b50d41bb22cd.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/4-character-refs-short-435656.webp" alt="Family Gardening in Twenty Cuts" width="100%" /></a><br>
<a href="./prompts/4-character-refs-short-435656.md"><strong>Family Gardening in Twenty Cuts</strong></a><br>
<a href="https://x.com/Dee_Ann_Rose/status/2085927721335435656">@Dee_Ann_Rose</a> · <a href="./prompts/4-character-refs-short-435656.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/4-character-refs-short-435656/video-fc04b50d41bb22cd.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Story</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/5-minutes-a-day-just-for-you-019376/video-684e2b5cdbc40431.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/5-minutes-a-day-just-for-you-019376.webp" alt="A Busy Mother’s Five-Minute Skincare Break" width="100%" /></a><br>
<a href="./prompts/5-minutes-a-day-just-for-you-019376.md"><strong>A Busy Mother’s Five-Minute Skincare Break</strong></a><br>
<a href="https://x.com/HeyZoyaKhan/status/2086797158125019376">@HeyZoyaKhan</a> · <a href="./prompts/5-minutes-a-day-just-for-you-019376.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/5-minutes-a-day-just-for-you-019376/video-684e2b5cdbc40431.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 33s · 16:9 · Brand-Film</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/57-60-962471/video-c1b889455b4bdb3e.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/57-60-962471.webp" alt="Jang-geum Makes the King Laugh" width="100%" /></a><br>
<a href="./prompts/57-60-962471.md"><strong>Jang-geum Makes the King Laugh</strong></a><br>
<a href="https://x.com/drjoetw/status/2085949088818962471">@drjoetw</a> · <a href="./prompts/57-60-962471.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/57-60-962471/video-c1b889455b4bdb3e.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 59s · 16:9 · Cinematic-Story</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-15-seconds-time-warp-disaster-created-using-seedance-2-195538/video-dcdb3ffacda1270a.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-15-seconds-time-warp-disaster-created-using-seedance-2-195538.webp" alt="Alex and the Runaway Time Portal" width="100%" /></a><br>
<a href="./prompts/a-15-seconds-time-warp-disaster-created-using-seedance-2-195538.md"><strong>Alex and the Runaway Time Portal</strong></a><br>
<a href="https://x.com/IsabellaHan_/status/2086853253791195538">@IsabellaHan_</a> · <a href="./prompts/a-15-seconds-time-warp-disaster-created-using-seedance-2-195538.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-15-seconds-time-warp-disaster-created-using-seedance-2-195538/video-dcdb3ffacda1270a.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Music-Video</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-30-second-3d-animated-action-emotional-story-b-685821/video-fafc0fb10175d81d.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-30-second-3d-animated-action-emotional-story-b-685821.webp" alt="An Animated Sword Fight from One Character Reference" width="100%" /></a><br>
<a href="./prompts/a-30-second-3d-animated-action-emotional-story-b-685821.md"><strong>An Animated Sword Fight from One Character Reference</strong></a><br>
<a href="https://x.com/ManuAGI01/status/2085932403596685821">@ManuAGI01</a> · <a href="./prompts/a-30-second-3d-animated-action-emotional-story-b-685821.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-30-second-3d-animated-action-emotional-story-b-685821/video-fafc0fb10175d81d.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-cinematic-journey-through-time-created-with-seedance-2-5-308685/video-328ef7c7380321e1.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-cinematic-journey-through-time-created-with-seedance-2-5-308685.webp" alt="From the Big Bang to the First Humans" width="100%" /></a><br>
<a href="./prompts/a-cinematic-journey-through-time-created-with-seedance-2-5-308685.md"><strong>From the Big Bang to the First Humans</strong></a><br>
<a href="https://x.com/RuzainaMeer/status/2096837494000308685">@RuzainaMeer</a> · <a href="./prompts/a-cinematic-journey-through-time-created-with-seedance-2-5-308685.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-cinematic-journey-through-time-created-with-seedance-2-5-308685/video-328ef7c7380321e1.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Music-Video</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-pixar-style-short-dave-checks-the-sky-before-leaving-551127/video-c42964de7b1f0dbb.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-pixar-style-short-dave-checks-the-sky-before-leaving-551127.webp" alt="Dave and the Furious City Pigeon" width="100%" /></a><br>
<a href="./prompts/a-pixar-style-short-dave-checks-the-sky-before-leaving-551127.md"><strong>Dave and the Furious City Pigeon</strong></a><br>
<a href="https://x.com/ContentStudioio/status/2086845291282551127">@ContentStudioio</a> · <a href="./prompts/a-pixar-style-short-dave-checks-the-sky-before-leaving-551127.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-pixar-style-short-dave-checks-the-sky-before-leaving-551127/video-c42964de7b1f0dbb.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 20s · 16:9 · Cinematic-Action</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-structured-15-second-high-intensity-action-due-398669/video-0b307f3b0df4248b.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-structured-15-second-high-intensity-action-due-398669.webp" alt="Sword and Dragon Staff on a Lantern-Lit Street" width="100%" /></a><br>
<a href="./prompts/a-structured-15-second-high-intensity-action-due-398669.md"><strong>Sword and Dragon Staff on a Lantern-Lit Street</strong></a><br>
<a href="https://x.com/Langby2/status/2086494563347398669">@Langby2</a> · <a href="./prompts/a-structured-15-second-high-intensity-action-due-398669.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-structured-15-second-high-intensity-action-due-398669/video-0b307f3b0df4248b.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-229811/video-545df238c0cf3cc1.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/action-film-study-229811.webp" alt="A Roadside Brush Fire on Bodycam" width="100%" /></a><br>
<a href="./prompts/action-film-study-229811.md"><strong>A Roadside Brush Fire on Bodycam</strong></a><br>
<a href="https://x.com/Strength04_X/status/2084820946595229811">@Strength04_X</a> · <a href="./prompts/action-film-study-229811.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-229811/video-545df238c0cf3cc1.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-279563/video-d074514740343214.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/action-film-study-279563.webp" alt="A Trainee’s Camcorder Diary" width="100%" /></a><br>
<a href="./prompts/action-film-study-279563.md"><strong>A Trainee’s Camcorder Diary</strong></a><br>
<a href="https://x.com/doctorwasif/status/2085224480155279563">@doctorwasif</a> · <a href="./prompts/action-film-study-279563.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-279563/video-d074514740343214.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Cinematic-Action</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-720086/video-fe0a610bd8c90ebf.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/action-film-study-720086.webp" alt="Breaking News at the End of a Car Chase" width="100%" /></a><br>
<a href="./prompts/action-film-study-720086.md"><strong>Breaking News at the End of a Car Chase</strong></a><br>
<a href="https://x.com/Strength04_X/status/2086040562583720086">@Strength04_X</a> · <a href="./prompts/action-film-study-720086.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/action-film-study-720086/video-fe0a610bd8c90ebf.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/ai-video-generation-just-got-terrifyingly-good-945734/video-b3beaebe93abff93.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/ai-video-generation-just-got-terrifyingly-good-945734.webp" alt="Eerie Reflections on Wet Asphalt" width="100%" /></a><br>
<a href="./prompts/ai-video-generation-just-got-terrifyingly-good-945734.md"><strong>Eerie Reflections on Wet Asphalt</strong></a><br>
<a href="https://x.com/AIwithSarah_/status/2086301678735945734">@AIwithSarah_</a> · <a href="./prompts/ai-video-generation-just-got-terrifyingly-good-945734.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/ai-video-generation-just-got-terrifyingly-good-945734/video-b3beaebe93abff93.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Horror</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/alpine-roller-coaster-ride/video-f3f0e16bdf419f53.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/alpine-roller-coaster-ride.webp" alt="Alpine Roller-Coaster Ride" width="100%" /></a><br>
<a href="./prompts/alpine-roller-coaster-ride.md"><strong>Alpine Roller-Coaster Ride</strong></a><br>
<a href="https://x.com/PromptSin/status/2083274044603007392">@PromptSin</a> · <a href="./prompts/alpine-roller-coaster-ride.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/alpine-roller-coaster-ride/video-f3f0e16bdf419f53.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 427:240 · Cinematic-Action</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/an-everyday-drive-made-special-by-the-glow-of-th-007654/video-263ec7fa8a57fde0.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/an-everyday-drive-made-special-by-the-glow-of-th-007654.webp" alt="A Classic Mustang on a Golden-Hour Drive" width="100%" /></a><br>
<a href="./prompts/an-everyday-drive-made-special-by-the-glow-of-th-007654.md"><strong>A Classic Mustang on a Golden-Hour Drive</strong></a><br>
<a href="https://x.com/Just_sharon7/status/2085277106960007654">@Just_sharon7</a> · <a href="./prompts/an-everyday-drive-made-special-by-the-glow-of-th-007654.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/an-everyday-drive-made-special-by-the-glow-of-th-007654/video-263ec7fa8a57fde0.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 21s · 16:9 · Brand-Film</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/app-097861/video-7aeb06b3bbeeeabe.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/app-097861.webp" alt="A Cheek Pinch in One Unbroken Close-Up" width="100%" /></a><br>
<a href="./prompts/app-097861.md"><strong>A Cheek Pinch in One Unbroken Close-Up</strong></a><br>
<a href="https://x.com/liyue_ai/status/2091497718351097861">@liyue_ai</a> · <a href="./prompts/app-097861.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/app-097861/video-7aeb06b3bbeeeabe.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 8s · 9:16 · Cinematic-Story</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/aquatic-brand-concept-journey/video-2be6b0e0afb0a2e4.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/aquatic-brand-concept-journey.webp" alt="Aquatic Brand Concept Journey" width="100%" /></a><br>
<a href="./prompts/aquatic-brand-concept-journey.md"><strong>Aquatic Brand Concept Journey</strong></a><br>
<a href="https://x.com/johnAGI168/status/2071429324394332446">@johnAGI168</a> · <a href="./prompts/aquatic-brand-concept-journey.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/aquatic-brand-concept-journey/video-2be6b0e0afb0a2e4.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 29s · 16:9 · Brand-Film</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/bazaar-chase-cinematic/video-4c4c03bfa22830cc.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/bazaar-chase-cinematic.webp" alt="Bazaar Chase Cinematic" width="100%" /></a><br>
<a href="./prompts/bazaar-chase-cinematic.md"><strong>Bazaar Chase Cinematic</strong></a><br>
<a href="https://x.com/ahmetmertugrul/status/2083262080627384716">@ahmetmertugrul</a> · <a href="./prompts/bazaar-chase-cinematic.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/bazaar-chase-cinematic/video-4c4c03bfa22830cc.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/blonde-warrior-battlefield/video-abc578ca30be6efb.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/blonde-warrior-battlefield.webp" alt="Blonde Warrior Battlefield" width="100%" /></a><br>
<a href="./prompts/blonde-warrior-battlefield.md"><strong>Blonde Warrior Battlefield</strong></a><br>
<a href="https://x.com/CharaspowerAI/status/2083251609115468147">@CharaspowerAI</a> · <a href="./prompts/blonde-warrior-battlefield.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/blonde-warrior-battlefield/video-abc578ca30be6efb.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 20s · 8:9 · Cinematic-Action</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/blue-disc-anime-hero-battle/video-94caf33689333954.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/blue-disc-anime-hero-battle.webp" alt="Blue-Disc Anime Hero Battle" width="100%" /></a><br>
<a href="./prompts/blue-disc-anime-hero-battle.md"><strong>Blue-Disc Anime Hero Battle</strong></a><br>
<a href="https://x.com/voxelplot/status/2083207679204331800">@voxelplot</a> · <a href="./prompts/blue-disc-anime-hero-battle.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/blue-disc-anime-hero-battle/video-94caf33689333954.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 24s · 1:1 · Cinematic-Action</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/bytedance-released-an-official-mpt-guide-and-mos-020061/video-8af66bbcadcaf927.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/bytedance-released-an-official-mpt-guide-and-mos-020061.webp" alt="A Claude Skill for Seedance 2.5 Prompts" width="100%" /></a><br>
<a href="./prompts/bytedance-released-an-official-mpt-guide-and-mos-020061.md"><strong>A Claude Skill for Seedance 2.5 Prompts</strong></a><br>
<a href="https://x.com/twoclipping/status/2085247950700020061">@twoclipping</a> · <a href="./prompts/bytedance-released-an-official-mpt-guide-and-mos-020061.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/bytedance-released-an-official-mpt-guide-and-mos-020061/video-8af66bbcadcaf927.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 25s · 43:30 · Cinematic-Story</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-handheld-dv-16mm-daily-vlog-footage-the-v-110168/video-a037aa546c356666.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/camera-handheld-dv-16mm-daily-vlog-footage-the-v-110168.webp" alt="A Dog Walk on Handheld Video" width="100%" /></a><br>
<a href="./prompts/camera-handheld-dv-16mm-daily-vlog-footage-the-v-110168.md"><strong>A Dog Walk on Handheld Video</strong></a><br>
<a href="https://x.com/maxxmalist/status/2085422370362110168">@maxxmalist</a> · <a href="./prompts/camera-handheld-dv-16mm-daily-vlog-footage-the-v-110168.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-handheld-dv-16mm-daily-vlog-footage-the-v-110168/video-a037aa546c356666.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Music-Video</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-handheld-dv-16mm-vertical-9-16-daily-vlog-178710/video-534bb32fcbefccb8.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/camera-handheld-dv-16mm-vertical-9-16-daily-vlog-178710.webp" alt="A Vertical Selfie Tour of the Gym" width="100%" /></a><br>
<a href="./prompts/camera-handheld-dv-16mm-vertical-9-16-daily-vlog-178710.md"><strong>A Vertical Selfie Tour of the Gym</strong></a><br>
<a href="https://x.com/maxxmalist/status/2085729553461178710">@maxxmalist</a> · <a href="./prompts/camera-handheld-dv-16mm-vertical-9-16-daily-vlog-178710.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-handheld-dv-16mm-vertical-9-16-daily-vlog-178710/video-534bb32fcbefccb8.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 16s · 9:16 · Brand-Film</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-look-handheld-mini-dv-camcorder-footage-f-761919/video-fdc553f782dd671c.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/camera-look-handheld-mini-dv-camcorder-footage-f-761919.webp" alt="Pressing Flowers on MiniDV" width="100%" /></a><br>
<a href="./prompts/camera-look-handheld-mini-dv-camcorder-footage-f-761919.md"><strong>Pressing Flowers on MiniDV</strong></a><br>
<a href="https://x.com/Strength04_X/status/2084269139556761919">@Strength04_X</a> · <a href="./prompts/camera-look-handheld-mini-dv-camcorder-footage-f-761919.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-look-handheld-mini-dv-camcorder-footage-f-761919/video-fdc553f782dd671c.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 31s · 16:9 · Brand-Film</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-look-handheld-mini-dv-camcorder-footage-f-981913/video-acad16faf28aa298.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/camera-look-handheld-mini-dv-camcorder-footage-f-981913.webp" alt="Flying a Kite on MiniDV" width="100%" /></a><br>
<a href="./prompts/camera-look-handheld-mini-dv-camcorder-footage-f-981913.md"><strong>Flying a Kite on MiniDV</strong></a><br>
<a href="https://x.com/Strength04_X/status/2083763307672981913">@Strength04_X</a> · <a href="./prompts/camera-look-handheld-mini-dv-camcorder-footage-f-981913.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/camera-look-handheld-mini-dv-camcorder-footage-f-981913/video-acad16faf28aa298.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 31s · 16:9 · Brand-Film</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/capoeira-vs-kung-fu-262757/video-be57f0f9245f362d.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/capoeira-vs-kung-fu-262757.webp" alt="Capoeira Meets Kung Fu in an Outdoor Ring" width="100%" /></a><br>
<a href="./prompts/capoeira-vs-kung-fu-262757.md"><strong>Capoeira Meets Kung Fu in an Outdoor Ring</strong></a><br>
<a href="https://x.com/pyona_ai/status/2086824785628262757">@pyona_ai</a> · <a href="./prompts/capoeira-vs-kung-fu-262757.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/capoeira-vs-kung-fu-262757/video-be57f0f9245f362d.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Cinematic-Story</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/cartoon-bulldog-versus-live-boxer-029228/video-ca3142256c322af3.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/cartoon-bulldog-versus-live-boxer-029228.webp" alt="Cartoon Bulldog Versus Live Boxer" width="100%" /></a><br>
<a href="./prompts/cartoon-bulldog-versus-live-boxer-029228.md"><strong>Cartoon Bulldog Versus Live Boxer</strong></a><br>
<a href="https://x.com/BaBELL81/status/2083562978730029228">@BaBELL81</a> · <a href="./prompts/cartoon-bulldog-versus-live-boxer-029228.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/cartoon-bulldog-versus-live-boxer-029228/video-ca3142256c322af3.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 24s · 16:9 · Brand-Film</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/catch-it-clean-it-grill-it-eat-it-all-100-657649/video-d1a5faa43e375327.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/catch-it-clean-it-grill-it-eat-it-all-100-657649.webp" alt="From Alpine River Trout to Campfire Dinner" width="100%" /></a><br>
<a href="./prompts/catch-it-clean-it-grill-it-eat-it-all-100-657649.md"><strong>From Alpine River Trout to Campfire Dinner</strong></a><br>
<a href="https://x.com/abxxai/status/2087189194720657649">@abxxai</a> · <a href="./prompts/catch-it-clean-it-grill-it-eat-it-all-100-657649.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/catch-it-clean-it-grill-it-eat-it-all-100-657649/video-d1a5faa43e375327.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 28s · 16:9 · Music-Video</sub>
</td>
<td></td>
</tr>
</table>

<a name="gallery-action-fantasy"></a>

### Action and fantasy

<table>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/19-0-20-6-crash-zoom-into-her-eyes-one-305933/video-d192ecd33f0bf72f.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/19-0-20-6-crash-zoom-into-her-eyes-one-305933.webp" alt="Kavi’s Tea Stall in the Monsoon Rush" width="100%" /></a><br>
<a href="./prompts/19-0-20-6-crash-zoom-into-her-eyes-one-305933.md"><strong>Kavi’s Tea Stall in the Monsoon Rush</strong></a><br>
<a href="https://x.com/Dheepanratnam/status/2087052653549305933">@Dheepanratnam</a> · <a href="./prompts/19-0-20-6-crash-zoom-into-her-eyes-one-305933.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/19-0-20-6-crash-zoom-into-her-eyes-one-305933/video-d192ecd33f0bf72f.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Animation</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-second-photorealistic-live-action-comedy-16-9-040994/video-447d537c3de4cdd2.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/30-second-photorealistic-live-action-comedy-16-9-040994.webp" alt="A Book, a Medicine Ball and a Hallway Mishap" width="100%" /></a><br>
<a href="./prompts/30-second-photorealistic-live-action-comedy-16-9-040994.md"><strong>A Book, a Medicine Ball and a Hallway Mishap</strong></a><br>
<a href="https://x.com/Naiknelofar788/status/2086137358358040994">@Naiknelofar788</a> · <a href="./prompts/30-second-photorealistic-live-action-comedy-16-9-040994.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/30-second-photorealistic-live-action-comedy-16-9-040994/video-447d537c3de4cdd2.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Animation</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/amazonian-warrior-animal-transformation/video-457affc3886e4839.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/amazonian-warrior-animal-transformation.webp" alt="Amazonian Warrior Animal Transformation" width="100%" /></a><br>
<a href="./prompts/amazonian-warrior-animal-transformation.md"><strong>Amazonian Warrior Animal Transformation</strong></a><br>
<a href="https://x.com/raza8542121/status/2083129360672776304">@raza8542121</a> · <a href="./prompts/amazonian-warrior-animal-transformation.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/amazonian-warrior-animal-transformation/video-457affc3886e4839.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Fantasy</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/another-experiment-with-a-30-second-cinematic-in-256736/video-7a23a7826e25c5be.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/another-experiment-with-a-30-second-cinematic-in-256736.webp" alt="A Mahabharata Epic in One Prompt" width="100%" /></a><br>
<a href="./prompts/another-experiment-with-a-30-second-cinematic-in-256736.md"><strong>A Mahabharata Epic in One Prompt</strong></a><br>
<a href="https://x.com/Prompting_Pixel/status/2085755137126256736">@Prompting_Pixel</a> · <a href="./prompts/another-experiment-with-a-30-second-cinematic-in-256736.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/another-experiment-with-a-30-second-cinematic-in-256736/video-7a23a7826e25c5be.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Animation</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/celestia-floating-magic-city/video-3d478d420944a020.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/celestia-floating-magic-city.webp" alt="Celestia Floating Magic City" width="100%" /></a><br>
<a href="./prompts/celestia-floating-magic-city.md"><strong>Celestia Floating Magic City</strong></a><br>
<a href="https://x.com/kantakanta1233/status/2083291892163506584">@kantakanta1233</a> · <a href="./prompts/celestia-floating-magic-city.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/celestia-floating-magic-city/video-3d478d420944a020.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 4:3 · Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/children-and-dragons-picnic-chaos-175096/video-9ba2f4f7b5730c0b.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/children-and-dragons-picnic-chaos-175096.webp" alt="Children and Dragons Picnic Chaos" width="100%" /></a><br>
<a href="./prompts/children-and-dragons-picnic-chaos-175096.md"><strong>Children and Dragons Picnic Chaos</strong></a><br>
<a href="https://x.com/AiMeowing/status/2083516822054175096">@AiMeowing</a> · <a href="./prompts/children-and-dragons-picnic-chaos-175096.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/children-and-dragons-picnic-chaos-175096/video-9ba2f4f7b5730c0b.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Animation</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/cleopatra-by-540828/video-148a664d1d6d89d8.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/cleopatra-by-540828.webp" alt="Cleopatra Receives a Roman Envoy" width="100%" /></a><br>
<a href="./prompts/cleopatra-by-540828.md"><strong>Cleopatra Receives a Roman Envoy</strong></a><br>
<a href="https://x.com/VeraVCreates/status/2083758894770540828">@VeraVCreates</a> · <a href="./prompts/cleopatra-by-540828.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/cleopatra-by-540828/video-148a664d1d6d89d8.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-141060/video-b7fdf0a40fd8d0a4.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-with-seedance-2-5-141060.webp" alt="Four Character Views of a Mumbai Tiffin Carrier" width="100%" /></a><br>
<a href="./prompts/created-with-seedance-2-5-141060.md"><strong>Four Character Views of a Mumbai Tiffin Carrier</strong></a><br>
<a href="https://x.com/Dheepanratnam/status/2087207404463141060">@Dheepanratnam</a> · <a href="./prompts/created-with-seedance-2-5-141060.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-141060/video-b7fdf0a40fd8d0a4.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 31s · 16:9 · Animation</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-on-822971/video-9bc5f48c72d506ac.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-with-seedance-2-5-on-822971.webp" alt="A Puppy Offers a Kitten a Flower" width="100%" /></a><br>
<a href="./prompts/created-with-seedance-2-5-on-822971.md"><strong>A Puppy Offers a Kitten a Flower</strong></a><br>
<a href="https://x.com/MrDasOnX/status/2087099309057822971">@MrDasOnX</a> · <a href="./prompts/created-with-seedance-2-5-on-822971.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-on-822971/video-9bc5f48c72d506ac.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Animation</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/dark-fantasy-anime-flythrough-opening-591666/video-5bb0becf20c97614.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/dark-fantasy-anime-flythrough-opening-591666.webp" alt="Dark-Fantasy Anime Flythrough Opening" width="100%" /></a><br>
<a href="./prompts/dark-fantasy-anime-flythrough-opening-591666.md"><strong>Dark-Fantasy Anime Flythrough Opening</strong></a><br>
<a href="https://x.com/yachimat_manga/status/2083477858337591666">@yachimat_manga</a> · <a href="./prompts/dark-fantasy-anime-flythrough-opening-591666.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/dark-fantasy-anime-flythrough-opening-591666/video-5bb0becf20c97614.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 24s · 16:9 · Animation</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/eryan-griffin-canyon-flight/video-8e8a324f2fd2f6c4.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/eryan-griffin-canyon-flight.webp" alt="Eryan and Griffin Canyon Flight" width="100%" /></a><br>
<a href="./prompts/eryan-griffin-canyon-flight.md"><strong>Eryan and Griffin Canyon Flight</strong></a><br>
<a href="https://x.com/markusmak12/status/2083094461811487182">@markusmak12</a> · <a href="./prompts/eryan-griffin-canyon-flight.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/eryan-griffin-canyon-flight/video-8e8a324f2fd2f6c4.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/every-fingerprint-every-frame-stutter-227781/video-069063c71273733d.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/every-fingerprint-every-frame-stutter-227781.webp" alt="A Clay Dragon Warms Up by the Fire" width="100%" /></a><br>
<a href="./prompts/every-fingerprint-every-frame-stutter-227781.md"><strong>A Clay Dragon Warms Up by the Fire</strong></a><br>
<a href="https://x.com/magnific/status/2086771389479227781">@magnific</a> · <a href="./prompts/every-fingerprint-every-frame-stutter-227781.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/every-fingerprint-every-frame-stutter-227781/video-069063c71273733d.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 19s · 4:5 · Animation</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/fantasy-film-study-565204/video-999f8eace5c51712.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/fantasy-film-study-565204.webp" alt="Solara’s Sun Blade on the Crystal Cliffs" width="100%" /></a><br>
<a href="./prompts/fantasy-film-study-565204.md"><strong>Solara’s Sun Blade on the Crystal Cliffs</strong></a><br>
<a href="https://x.com/Dheepanratnam/status/2085701526920565204">@Dheepanratnam</a> · <a href="./prompts/fantasy-film-study-565204.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/fantasy-film-study-565204/video-999f8eace5c51712.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/fantasy-palace-romance-drama/video-b088c21af7168025.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/fantasy-palace-romance-drama.webp" alt="Fantasy Palace Romance Drama" width="100%" /></a><br>
<a href="./prompts/fantasy-palace-romance-drama.md"><strong>Fantasy Palace Romance Drama</strong></a><br>
<a href="https://x.com/Just_sharon7/status/2083122179693232612">@Just_sharon7</a> · <a href="./prompts/fantasy-palace-romance-drama.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/fantasy-palace-romance-drama/video-b088c21af7168025.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Fantasy</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/giant-and-dragon-lake-battle/video-b1a38b4d11848024.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/giant-and-dragon-lake-battle.webp" alt="Giant and Dragon Lake Battle" width="100%" /></a><br>
<a href="./prompts/giant-and-dragon-lake-battle.md"><strong>Giant and Dragon Lake Battle</strong></a><br>
<a href="https://x.com/hedo_ist/status/2083219828471382503">@hedo_ist</a> · <a href="./prompts/giant-and-dragon-lake-battle.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/giant-and-dragon-lake-battle/video-b1a38b4d11848024.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 40s · 7:6 · Fantasy</sub>
</td>
</tr>
</table>

<a name="gallery-music-performance"></a>

### Music and performance

<table>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/ancient-dance-character-biography-209987/video-d5324de181277991.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/ancient-dance-character-biography-209987.webp" alt="Ancient Dance Character Biography" width="100%" /></a><br>
<a href="./prompts/ancient-dance-character-biography-209987.md"><strong>Ancient Dance Character Biography</strong></a><br>
<a href="https://x.com/MrLarus/status/2083558691895209987">@MrLarus</a> · <a href="./prompts/ancient-dance-character-biography-209987.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/ancient-dance-character-biography-209987/video-d5324de181277991.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Performance</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/continuous-body-control-dance-test-900903/video-ce32b9dcf44a7daf.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/continuous-body-control-dance-test-900903.webp" alt="Continuous Body-Control Dance Test" width="100%" /></a><br>
<a href="./prompts/continuous-body-control-dance-test-900903.md"><strong>Continuous Body-Control Dance Test</strong></a><br>
<a href="https://x.com/noman23761/status/2083478189028900903">@noman23761</a> · <a href="./prompts/continuous-body-control-dance-test-900903.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/continuous-body-control-dance-test-900903/video-ce32b9dcf44a7daf.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Dance</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/live-action-duo-dance-practice/video-49b7c335d264fce9.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/live-action-duo-dance-practice.webp" alt="Live-Action Duo Dance Practice" width="100%" /></a><br>
<a href="./prompts/live-action-duo-dance-practice.md"><strong>Live-Action Duo Dance Practice</strong></a><br>
<a href="https://x.com/sailorv321/status/2083090842814996920">@sailorv321</a> · <a href="./prompts/live-action-duo-dance-practice.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/live-action-duo-dance-practice/video-49b7c335d264fce9.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Dance</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/tractor-dance-motion-transfer/video-33b0883872d2d85d.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/tractor-dance-motion-transfer.webp" alt="Tractor Dance Motion Transfer" width="100%" /></a><br>
<a href="./prompts/tractor-dance-motion-transfer.md"><strong>Tractor Dance Motion Transfer</strong></a><br>
<a href="https://x.com/TanLuAI/status/2083109850985468125">@TanLuAI</a> · <a href="./prompts/tractor-dance-motion-transfer.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/tractor-dance-motion-transfer/video-33b0883872d2d85d.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 4:3 · Dance</sub>
</td>
<td></td>
<td></td>
</tr>
</table>

<a name="gallery-vlog-social"></a>

### Everyday life

<table>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-morning-walk-woman-golden-retriever-quiet-suburban-park-nothing-540574/video-82b4a8485bb8e24c.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/a-morning-walk-woman-golden-retriever-quiet-suburban-park-nothing-540574.webp" alt="The Golden Retriever Who Almost Plays Fetch" width="100%" /></a><br>
<a href="./prompts/a-morning-walk-woman-golden-retriever-quiet-suburban-park-nothing-540574.md"><strong>The Golden Retriever Who Almost Plays Fetch</strong></a><br>
<a href="https://x.com/NexlowX/status/2086925555933540574">@NexlowX</a> · <a href="./prompts/a-morning-walk-woman-golden-retriever-quiet-suburban-park-nothing-540574.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/a-morning-walk-woman-golden-retriever-quiet-suburban-park-nothing-540574/video-82b4a8485bb8e24c.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 15s · 16:9 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/casual-apartment-tour/video-ffc6a2c4af0c11ee.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/casual-apartment-tour.webp" alt="Casual Apartment Tour" width="100%" /></a><br>
<a href="./prompts/casual-apartment-tour.md"><strong>Casual Apartment Tour</strong></a><br>
<a href="https://x.com/jaynwabueze/status/2083215236157358255">@jaynwabueze</a> · <a href="./prompts/casual-apartment-tour.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/casual-apartment-tour/video-ffc6a2c4af0c11ee.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 29s · 9:16 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741/video-1575efe766a87a46.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.webp" alt="A Morning Workout in Two Takes" width="100%" /></a><br>
<a href="./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md"><strong>A Morning Workout in Two Takes</strong></a><br>
<a href="https://x.com/ElsaSofia__AI/status/2092207601991999741">@ElsaSofia__AI</a> · <a href="./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741/video-1575efe766a87a46.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 45s · 16:9 · Vlog</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/create-a-30-second-ultra-realistic-documentary-home-video-of-620321/video-b51bdf9fed1d559e.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/create-a-30-second-ultra-realistic-documentary-home-video-of-620321.webp" alt="A Late-Morning Walk Through Korean Backstreets" width="100%" /></a><br>
<a href="./prompts/create-a-30-second-ultra-realistic-documentary-home-video-of-620321.md"><strong>A Late-Morning Walk Through Korean Backstreets</strong></a><br>
<a href="https://x.com/john_my07/status/2087119362486620321">@john_my07</a> · <a href="./prompts/create-a-30-second-ultra-realistic-documentary-home-video-of-620321.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/create-a-30-second-ultra-realistic-documentary-home-video-of-620321/video-b51bdf9fed1d559e.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-on-seedance-2-5-543579/video-b547c933a60bc9de.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-on-seedance-2-5-543579.webp" alt="One Umbrella on a Rainy Campus" width="100%" /></a><br>
<a href="./prompts/created-on-seedance-2-5-543579.md"><strong>One Umbrella on a Rainy Campus</strong></a><br>
<a href="https://x.com/nawalsehar/status/2096832969453543579">@nawalsehar</a> · <a href="./prompts/created-on-seedance-2-5-543579.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-on-seedance-2-5-543579/video-b547c933a60bc9de.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-this-video-using-gpt-image-2-seedance-2-5-410098/video-d30323390a17079d.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-this-video-using-gpt-image-2-seedance-2-5-410098.webp" alt="A Trip to the Cosmetics Shop" width="100%" /></a><br>
<a href="./prompts/created-this-video-using-gpt-image-2-seedance-2-5-410098.md"><strong>A Trip to the Cosmetics Shop</strong></a><br>
<a href="https://x.com/AiWithSaira/status/2091753773425410098">@AiWithSaira</a> · <a href="./prompts/created-this-video-using-gpt-image-2-seedance-2-5-410098.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-this-video-using-gpt-image-2-seedance-2-5-410098/video-d30323390a17079d.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Vlog</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-318531/video-c393d75ff15e9b69.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-with-seedance-2-5-318531.webp" alt="Minji’s Garden Hose on Home Video" width="100%" /></a><br>
<a href="./prompts/created-with-seedance-2-5-318531.md"><strong>Minji’s Garden Hose on Home Video</strong></a><br>
<a href="https://x.com/frametheory058/status/2095003298747318531">@frametheory058</a> · <a href="./prompts/created-with-seedance-2-5-318531.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-318531/video-c393d75ff15e9b69.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 9:16 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-590940/video-44f9da539be87f0b.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-with-seedance-2-5-590940.webp" alt="A Vintage Scooter Ride to Meet a Friend" width="100%" /></a><br>
<a href="./prompts/created-with-seedance-2-5-590940.md"><strong>A Vintage Scooter Ride to Meet a Friend</strong></a><br>
<a href="https://x.com/nawalsehar/status/2087465121421590940">@nawalsehar</a> · <a href="./prompts/created-with-seedance-2-5-590940.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-590940/video-44f9da539be87f0b.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Vlog</sub>
</td>
<td width="33%" valign="top">
<a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-on-370629/video-d8e2a65382d2378e.webm"><img src="https://media.beatapi.io/showcase/awesome-seedance-3-prompts/previews/created-with-seedance-2-5-on-370629.webp" alt="A Summer Travel Diary in Bali" width="100%" /></a><br>
<a href="./prompts/created-with-seedance-2-5-on-370629.md"><strong>A Summer Travel Diary in Bali</strong></a><br>
<a href="https://x.com/eshal__ai/status/2096840505355370629">@eshal__ai</a> · <a href="./prompts/created-with-seedance-2-5-on-370629.md">Full prompt</a> · <a href="https://media.beatapi.io/prompt-gallery/seedance-2-5/created-with-seedance-2-5-on-370629/video-d8e2a65382d2378e.webm">Video</a><br>
<sub>Seedance 2.5 Baseline · 30s · 16:9 · Vlog</sub>
</td>
</tr>
</table>

## FAQ

### Are these Seedance 2.6 prompt examples?

The top **8 pinned clips** are verified real Seedance 2.6 & Seedance 2.6 Flash outputs (including side-by-side 2.6 vs 2.5 benchmarks), followed by **60 verified Seedance 2.5 baselines** (`68` total). Each card opens the original creator post and full prompt so you can replay the exact shot directly through BeatAPI’s live `seedance-2.6` or `seedance-2.6-flash` endpoints.

### What are the live Seedance 2.6 & 2.6 Flash API specs, endpoints, and pricing on BeatAPI?

Both **`seedance-2.6`** (Flagship GA) and **`seedance-2.6-flash`** (Early Sale) are **LIVE** on BeatAPI (`POST https://api.beatapi.io/v1/videos/tasks`, poll `GET https://api.beatapi.io/v1/tasks/{task_id}`, upload local files via `POST https://api.beatapi.io/v1/files`):

- **`seedance-2.6`**: **4–30s** (default `5`), 24 fps native audio included, **`720p` / `1080p` / `4K`** (no `480p`), **up to 50 references** (30 images / 10 videos / 10 audio), and `task_type` (`auto` / `reference` / `edit` / `extend`). Launch pricing (20% off official list + 100% refunded on failed tasks): 8s `720p` **$1.570248** (`720p_v2v` **$1.88496**), 8s `1080p` **$3.876984** (`1080p_v2v` **$4.61538**), 8s `4K` **$6.2532** (`4K_v2v` **$7.73388**). Docs: [beatapi.io/docs/api-reference/video-api/seedance-2-6](https://beatapi.io/docs/api-reference/video-api/seedance-2-6).
- **`seedance-2.6-flash`**: **4–30s** (default `5`), 24 fps native audio included, **480p / 720p / 1080p**, **up to 20 references** (10 images / 5 videos / 5 audio), and `task_type` (`auto` / `reference` / `edit` / `extend`). 8s 480p **$0.315005** (8s video reference **$0.386694**), 8s `720p` **$0.653112** (`720p_v2v` **$0.77616**), 8s `1080p` **$1.313172** (`1080p_v2v` **$1.55925**). Docs: [Flash API](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash).
- Product overview & live pricing: [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · [beatapi.io/pricing](https://beatapi.io/pricing).

### Does Seedance 2.6 support 45-second shots, 70 references, or 480p drafts?

No — **Seedance 2.6** runs **4–30s** with up to **50 references** (20 on Flash) and starts at **720p** (no `480p`). If you need **45-second single takes or 70 references**, use BeatAPI’s live **HappyWan** (`happywan`). If you need **`480p`** low-cost drafts or `draft` / `return_last_frame` fields, use BeatAPI’s live **Seedance 2.5 / 2.5 Flash** (`seedance-2.5` / `seedance-2.5-flash`). Seedance 2.6 Flash also supports 480p.

### Why are some clips longer than 30 seconds?

The duration on a card measures the published video clip. For example, a comparison clip may play two 15-second generations plus a scorecard, and [morning workout](./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md) joins a 30-second segment to a 15-second continuation.

### Where can I find the prompt and credit the creator?

Select **Full prompt** for the creator’s text and source links. Select the author’s handle for the original post. The repository’s MIT license covers the tooling. [Creator rights and attribution](./LICENSE.md)

## More BeatAPI Prompt & Coding Galleries

**Seedance 2.6 developer tools** · [API starter kit](https://github.com/BeatAPI/seedance-2-6-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-seedance-2-6-api) · [MCP server](https://github.com/BeatAPI/seedance-2-6-mcp?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-seedance-2-6-mcp) · [n8n nodes](https://github.com/BeatAPI/n8n-nodes-seedance-2-6?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-n8n-nodes-seedance-2-6) · [ComfyUI nodes](https://github.com/BeatAPI/seedance-2-6-comfyui?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-seedance-2-6-comfyui)

**Prompt galleries** · [HappyWan prompts](https://github.com/BeatAPI/awesome-happywan-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-awesome-happywan-prompts) · [Nano Banana 3 prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-awesome-nano-banana-3-prompts) · [Seedance 2.5 prompts](https://github.com/BeatAPI/awesome-seedance-2-5-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-seedance-2-6-prompts&utm_content=en-footer-awesome-seedance-2-5-prompts)
