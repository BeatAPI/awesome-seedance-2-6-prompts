# Seedance 2.6 prompts · the one-take test

[简体中文](./README.zh-CN.md)

<img src="./assets/readme-hero.webp" width="100%" alt="Seedance 2.6 shot comparison tracker, with frames from Seedance 2.5 baseline clips" />

**Pre-Release / Partner Teaser Tracker · 11 December 2026.** Want to keep a character recognizable through a 45-second take? Start with a clip below, open its creator's prompt, and pick one detail to follow from the first frame to the last. All 60 videos are **Seedance 2.5 baselines**.

The public post had passed 204,500 views by 11 December. On 10 December, Renoise invited creators to its early-access program and previewed three capabilities under the **Seedance 2.6** name. The final ByteDance name could be Seedance 2.6 or Seedance 3.0. A public 2.6 API identifier is still unconfirmed. This tracker follows the Renoise claims and the HappyWan comparison. The [parallel naming tracker](https://github.com/BeatAPI/awesome-seedance-3-prompts) follows Seedance 3.0. [Original Renoise post](https://x.com/renoiseai/status/2131021912281338347).

## HappyWan vs Seedance 2.6

| Model | Evidence on 11 Dec 2026 | Maximum single generation | Reference inputs | API model ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5](https://beatapi.io/seedance-2.5-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | Live on BeatAPI | 30 seconds | 30 images + 10 videos + 10 audio files | `seedance-2.5` |
| [HappyWan](https://beatapi.io/happywan-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) | Live on BeatAPI | 45 seconds | 50 images + 10 videos + 10 audio files | `happywan` |
| [Seedance 2.6](https://x.com/renoiseai/status/2131021912281338347) | Renoise partner teaser | 45 seconds claimed | 70 total claimed. Media split unconfirmed. | Awaiting official ID |

## Three shots to plan

- **45 seconds, one take.** Sketch where the camera starts, turns and stops. In a live HappyWan run, mark the first unintended cut or jump in the camera path. For a Seedance 2.5 control, use a common duration of up to 30 seconds.
- **70 references in one shot.** Make a numbered reference sheet. Assign the subject, wardrobe, room and sound distinct inputs. For a matched comparison, start with the same small set on both live models. Reserve the 70-input stress test for HappyWan today.
- **Any style, same character.** Pick one face and a recognizable accessory. Compare their shape before and after a visual style change. Renoise previewed this capability. The gallery provides material for selecting a control shot.

[Open the live Seedance 2.5 gallery](https://beatapi.io/seedance-2-5-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-seedance-2-6-prompts) · [Download the catalog](./data/cases.json)

## Baseline screening room

Select a still to play its WebM. Open the case title for the original prompt, creator post and prompt source. Times shown are published clip lengths, which can include edits.
