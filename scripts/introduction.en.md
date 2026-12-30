The gallery opens with 8 Seedance 2.6 and Flash examples, followed by 60 Seedance 2.5 clips for comparison. For motion control, compare the left and right hand instructions in the Japanese comedy benchmark. For lip sync, watch the 10-second Flash commercial.

## Model specifications

| Model | Model ID | Status | Duration | Resolution (24 fps native audio) | Max Reference Inputs | Task Types & Notes |
| --- | --- | --- | --- | --- | --- | --- |
| [Seedance 2.6 (Flagship GA)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) | `seedance-2.6` | Available | **4–30s** (default `5`) | **720p / 1080p / Native 4K** (no `480p`) | **Up to 50** (30 img / 10 vid / 10 aud) | `auto` / `reference` / `edit` / `extend` · native audio included |
| [Seedance 2.6 Flash (Early Sale)](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash) | `seedance-2.6-flash` | Available | **4–30s** (default `5`) | **480p / 720p / 1080p** | **Up to 20** (10 img / 5 vid / 5 aud) | `auto` / `reference` / `edit` / `extend` · faster, lower-cost 2.6 |
| [Seedance 2.5 / 2.5 Flash](https://beatapi.io/seedance-2.5-api) | `seedance-2.5` / `seedance-2.5-flash` | Available | 4–30s | **480p** / 720p / 1080p / 4K | Up to 50 (30 img / 10 vid / 10 aud) | Use for `480p` budget drafts or `draft` / `return_last_frame` workflows |
| [HappyWan](https://beatapi.io/happywan-api) | `happywan` | Available | **4–45s** | 480p–1080p | **Up to 70** (50 img / 10 vid / 10 aud) | Use for 45s single takes or 70-reference workloads |

## Launch pricing (100% Refunded on Failed Tasks)

Full live catalog: [API pricing](https://beatapi.io/pricing) · Product page: [Seedance 2.6 API](https://beatapi.io/seedance-2.6-api) · Docs: [Seedance 2.6](https://beatapi.io/docs/api-reference/video-api/seedance-2-6) · [Seedance 2.6 Flash](https://beatapi.io/docs/api-reference/video-api/seedance-2-6-flash)

| Model | Spec (8s Reference) | BeatAPI Price (USD) | Approx. Per-Sec | Reference Video Surcharge / Delta |
| --- | --- | --- | --- | --- |
| `seedance-2.6` | 8s · `720p` | **$1.570248** | `~$0.196/s` | N/A |
| `seedance-2.6` | 8s · `720p_v2v` (with 8s ref video) | **$1.88496** | N/A | `±$0.117504 / ref video sec` |
| `seedance-2.6` | 8s · `1080p` | **$3.876984** | `~$0.485/s` | N/A |
| `seedance-2.6` | 8s · `1080p_v2v` (with 8s ref video) | **$4.61538** | N/A | `±$0.287712 / ref video sec` |
| `seedance-2.6` | 8s · `4K` | **$6.2532** | `~$0.782/s` | N/A |
| `seedance-2.6` | 8s · `4K_v2v` (with 8s ref video) | **$7.73388** | N/A | `±$0.482112 / ref video sec` |
| `seedance-2.6-flash` | 8s · `480p` | **$0.315005** | `~$0.0394/s` | N/A |
| `seedance-2.6-flash` | 8s · `720p` | **$0.653112** | `~$0.0816/s` | N/A |
| `seedance-2.6-flash` | 8s · `480p_v2v` (with 8s ref video) | **$0.386694** | N/A | `±$0.024106 / ref video sec` |
| `seedance-2.6-flash` | 8s · `720p_v2v` (with 8s ref video) | **$0.77616** | N/A | `±$0.048384 / ref video sec` |
| `seedance-2.6-flash` | 8s · `1080p` | **$1.313172** | `~$0.1641/s` | N/A |
| `seedance-2.6-flash` | 8s · `1080p_v2v` (with 8s ref video) | **$1.55925** | N/A | `±$0.0972 / ref video sec` |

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
- **Need 45-second single takes or 70 references?** Those limits belong to **HappyWan** (`happywan`: up to 45s & 70 refs), not Seedance 2.6.
