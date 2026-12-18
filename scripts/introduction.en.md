**LIVE now on BeatAPI (`seedance-2.6` Flagship GA + `seedance-2.6-flash` Early Sale) · Limited-time launch pricing: 20% off official list price across every tier + 100% refunded on failed tasks · 4–30s · 720p / 1080p / Native 4K (no `480p`) · up to 50 / 20 refs + Video Edit & Extend · 8 verified real Seedance 2.6 & 2.6 Flash clips pinned below + 60 Seedance 2.5 baselines.**

Start with **8 verified Seedance 2.6 & 2.6 Flash showcases** pinned at the top (a 30s 1080p 5-reference Hong Kong martial-arts short + a 41s side-by-side Seedance 2.6 vs 2.5 multi-style cliff battle benchmark + a 30s 10-shot Taekwondo vs. Pencak Silat anime fight comparing free-form vs. Seedance syntax prompts + a 25s 23-node multi-reference Western saloon standoff testing 7 character sheets, 3 voices, weapons & 3D blocking + a 30s 2002 post-Gaokao nostalgic MiniDV home video with 5 timestamped scene beats, Mandarin native dialogue & wired-headphone physical continuity + a verified **Seedance 2.6 Flash** 10s 9:16 1987 Verhoeven-style animatronic robot salesman TV commercial one-take with synchronized English dialogue + a 30s 60fps dark-fantasy colosseum duel locking two distinct warriors, weapons & arena lighting across 20+ timecoded cinematic shots with native battle audio + a 40s 1080p side-by-side Japanese live-action physical comedy benchmark testing 10 overlapping left/right & sequence instructions with face/body/voice references where Seedance 2.6 scores 10/10 vs 2.5’s 7/10), followed by **60 attributed Seedance 2.5 baseline clips** with full creator prompts.

## Live BeatAPI Specs & Model Comparison

| Model | BeatAPI Model ID | Status | Duration | Resolution (24 fps native audio) | Max Reference Inputs | Task Types & Notes |
| --- | --- | --- | --- | --- | --- | --- |
| [Seedance 2.6 (Flagship GA)](https://docs.beatapi.io/api-reference/video-api/seedance-2-6) | `seedance-2.6` | **LIVE** | **4–30s** (default `5`) | **720p / 1080p / Native 4K** (no `480p`) | **Up to 50** (30 img / 10 vid / 10 aud) | `auto` / `reference` / `edit` / `extend` · native audio included |
| [Seedance 2.6 Flash (Early Sale)](https://docs.beatapi.io/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | **LIVE** | **4–30s** (default `5`) | **720p / 1080p** (no `480p`, no `4K`) | **Up to 20** (10 img / 5 vid / 5 aud) | `auto` / `reference` / `edit` / `extend` · faster, lower-cost 2.6 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | `seedance-2.5` / `seedance-2.5-flash` | **LIVE** | 4–30s | **480p** / 720p / 1080p / 4K | Up to 50 (30 img / 10 vid / 10 aud) | Use for `480p` budget drafts or `draft` / `return_last_frame` workflows |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | `happywan` | **LIVE** | **4–45s** | 480p–1080p | **Up to 70** (50 img / 10 vid / 10 aud) | Use for 45s single takes or 70-reference workloads |

## Live BeatAPI Launch Pricing (20% Off Official List · 100% Refunded on Failed Tasks)

Full live catalog: [beatapi.io/pricing](https://beatapi.io/pricing) · Product page: [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · Docs: [Seedance 2.6](https://docs.beatapi.io/api-reference/video-api/seedance-2-6) · [Seedance 2.6 Flash](https://docs.beatapi.io/api-reference/video-api/seedance-2-6-flash)

| Model | Spec (8s Reference) | BeatAPI Price (USD) | Approx. Per-Sec | Reference Video Surcharge / Delta |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8s · `720p` | **$1.570248** | `~$0.196/s` | — |
| `seedance-2.6` | 8s · `720p_v2v` (with 8s ref video) | **$1.88496** | — | `±$0.117504 / ref video sec` |
| `seedance-2.6` | 8s · `1080p` | **$3.876984** | `~$0.485/s` | — |
| `seedance-2.6` | 8s · `1080p_v2v` (with 8s ref video) | **$4.61538** | — | `±$0.287712 / ref video sec` |
| `seedance-2.6` | 8s · `4K` | **$6.2532** | `~$0.782/s` | — |
| `seedance-2.6` | 8s · `4K_v2v` (with 8s ref video) | **$7.73388** | — | `±$0.482112 / ref video sec` |
| `seedance-2.6-flash` | 8s · `720p` | **$1.028304** | `~$0.129/s` | — |
| `seedance-2.6-flash` | 8s · `720p_v2v` (with 8s ref video) | **$1.2474** | — | `±$0.07776 / ref video sec` |
| `seedance-2.6-flash` | 8s · `1080p` | **$2.563812** | `~$0.320/s` | — |
| `seedance-2.6-flash` | 8s · `1080p_v2v` (with 8s ref video) | **$3.1185** | — | `±$0.1944 / ref video sec` |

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
- **Fast 1080p runs (up to 20 refs) vs `480p` budget drafts.** Use `seedance-2.6-flash` (`720p`/`1080p`, up to 10 img / 5 vid / 5 aud, also supporting `edit` & `extend`) for faster, lower-cost 2.6 iterations; keep `seedance-2.5` / `seedance-2.5-flash` whenever you specifically need `480p` drafts.
- **Need 45-second single takes or 70 references?** Those limits belong to BeatAPI’s live **HappyWan** (`happywan`: up to 45s & 70 refs), not Seedance 2.6.
