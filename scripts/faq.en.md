## FAQ

### Are these Seedance 2.6 prompt examples?

The top **8 pinned clips** are verified real Seedance 2.6 & Seedance 2.6 Flash outputs (including side-by-side 2.6 vs 2.5 benchmarks), followed by **60 verified Seedance 2.5 baselines** (`68` total). Each card opens the original creator post and full prompt so you can replay the exact shot directly through BeatAPI’s live `seedance-2.6` or `seedance-2.6-flash` endpoints.

### What are the live Seedance 2.6 & 2.6 Flash API specs, endpoints, and pricing on BeatAPI?

Both **`seedance-2.6`** (Flagship GA) and **`seedance-2.6-flash`** (Early Sale) are **LIVE** on BeatAPI (`POST https://api.beatapi.io/v1/videos/tasks`, poll `GET https://api.beatapi.io/v1/tasks/{task_id}`, upload local files via `POST https://api.beatapi.io/v1/files`):

- **`seedance-2.6`**: **4–30s** (default `5`), 24 fps native audio included, **`720p` / `1080p` / `4K`** (no `480p`), **up to 50 references** (30 images / 10 videos / 10 audio), and `task_type` (`auto` / `reference` / `edit` / `extend`). Launch pricing (20% off official list + 100% refunded on failed tasks): 8s `720p` **$1.570248** (`720p_v2v` **$1.88496**), 8s `1080p` **$3.876984** (`1080p_v2v` **$4.61538**), 8s `4K` **$6.2532** (`4K_v2v` **$7.73388**). Docs: [docs.beatapi.io/api-reference/video-api/seedance-2-6](https://docs.beatapi.io/api-reference/video-api/seedance-2-6).
- **`seedance-2.6-flash`**: **4–30s** (default `5`), 24 fps native audio included, **`720p` / `1080p`** (no `480p`, no `4K`), **up to 20 references** (10 images / 5 videos / 5 audio), and `task_type` (`auto` / `reference` / `edit` / `extend`). Launch pricing (20% off official list + 100% refunded on failed tasks): 8s `720p` **$1.028304** (`720p_v2v` **$1.2474**), 8s `1080p` **$2.563812** (`1080p_v2v` **$3.1185**). Docs: [docs.beatapi.io/api-reference/video-api/seedance-2-6-flash](https://docs.beatapi.io/api-reference/video-api/seedance-2-6-flash).
- Product overview & live pricing: [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api) · [beatapi.io/pricing](https://beatapi.io/pricing).

### Does Seedance 2.6 support 45-second shots, 70 references, or 480p drafts?

No — **Seedance 2.6** runs **4–30s** with up to **50 references** (20 on Flash) and starts at **720p** (no `480p`). If you need **45-second single takes or 70 references**, use BeatAPI’s live **HappyWan** (`happywan`). If you need **`480p`** low-cost drafts or `draft` / `return_last_frame` fields, use BeatAPI’s live **Seedance 2.5 / 2.5 Flash** (`seedance-2.5` / `seedance-2.5-flash`).

### Why are some clips longer than 30 seconds?

The duration on a card measures the published video clip. For example, a comparison clip may play two 15-second generations plus a scorecard, and [morning workout](./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md) joins a 30-second segment to a 15-second continuation.

### Where can I find the prompt and credit the creator?

Select **Full prompt** for the creator’s text and source links. Select the author’s handle for the original post. The repository’s MIT license covers the tooling. [Creator rights and attribution](./LICENSE.md)
