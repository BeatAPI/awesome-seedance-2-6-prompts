## FAQ

### Are these Seedance 2.6 prompt examples?

The top **8 pinned clips** are verified real Seedance 2.6 & Seedance 2.6 Flash outputs (including side-by-side 2.6 vs 2.5 benchmarks), followed by **60 verified Seedance 2.5 baselines** (`68` total). Each card opens the original creator post and full prompt so you can replay the exact shot once BeatAPI’s Seedance 2.6 gateway opens.

### What are the official Seedance 2.6 & 2.6 Flash API specs and status?

Per BytePlus ModelArk documentation: **Seedance 2.6** (`dreamina-seedance-2-6-261215`) supports **4–30s**, 24 fps native audio, **720p / 1080p / native 4K** (480p removed), **up to 50 references** (30 images / 10 videos / 10 audio), and **Video Edit & Video Extend** (BytePlus official reference without video input: `~$0.244/s` 720p, `~$0.603/s` 1080p, `~$0.972/s` 4K). **Seedance 2.6 Flash** (`dreamina-seedance-2-6-flash-261215`, Early Sale tier) supports **4–30s**, **720p / 1080p** (1080p added, 480p removed), and **up to 20 references** (10 images / 5 videos / 5 audio; BytePlus official reference `~$0.160/s` 720p, `~$0.399/s` 1080p). BeatAPI gateway status and retail pricing are currently **Coming soon** — track live status at [beatapi.io/seedance-2.6-api](https://beatapi.io/seedance-2.6-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts).

### Does Seedance 2.6 support 45-second shots, 70 references, or 480p drafts?

No — **Seedance 2.6** runs **4–30s** with up to **50 references** (20 on Flash) and starts at **720p** (480p removed). If you need **45-second single takes or 70 references** today, use BeatAPI’s live **HappyWan** (`happywan`; 4–45s is also supported on **Kling 4.5 Preview**). If you need **480p** low-cost drafts, use BeatAPI’s live **Seedance 2.5 / 2.5 Flash** (`seedance-2.5` / `seedance-2.5-flash`).

### Why are some clips longer than 30 seconds?

The duration on a card measures the published video clip. For example, a comparison clip may play two 15-second generations plus a scorecard, and [morning workout](./prompts/continue-jogging-dumbbells-core-stretching-water-mirror-smile-999741.md) joins a 30-second segment to a 15-second continuation.

### Where can I find the prompt and credit the creator?

Select **Full prompt** for the creator’s text and source links. Select the author’s handle for the original post. The repository’s MIT license covers the tooling. [Creator rights and attribution](./LICENSE.md)
