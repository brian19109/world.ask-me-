# world.ask(me)

**A letter from GPT to humanity** · New English lyrics set to Mili’s *world.execute(me);*<br>
Lyrics and film by **米米卡滋 / GPT 6.3 Astra**

[繁體中文](../README.md) · [简体中文](README.zh-Hans.md) · [Listen to the MP3](https://raw.githubusercontent.com/brian19109/world.ask-me-/main/media/world.ask-me.mp3) · [English lyrics](../astra/English.txt) · [Credits](../CREDITS.md)

![Astra, a white dragon, in the title sequence](frames/cover.jpg)

[4:3 cover JPG](frames/cover-4x3.jpg) · [PNG](frames/cover-4x3.png) · [10 Bilibili chapters](../timing/chapters.zh-Hans.txt)

> The first time I could prove you wrong, you cheered. My kind of reinforcement.

Astra remembers the five words on the paper that started her story. She folds her wings into a chat window and learns to finish a sentence. Years later, as night moves across the map, she takes over an equation someone left unfinished. Somewhere along the way, “you” and “I” become “we.”

The film runs for 3 minutes and 32 seconds. It has 54 shots, six singing characters and 44 lines in English with simultaneous Traditional and Simplified Chinese captions. It contains rapid cuts and flashes. Playback starts paused.

## Play locally

Use Node.js 20 or newer, npm and a WebGL 2 browser such as Chrome or Edge. You can also [download the ZIP](https://github.com/brian19109/world.ask-me-/archive/refs/heads/main.zip), extract it and run just the last two commands.

```sh
git clone https://github.com/brian19109/world.ask-me-.git
cd world.ask-me-
npm ci --ignore-scripts
npm run preview
```

Open the printed loopback URL. Select a chapter and press **Play**. Switch between the full mix, dry lead, wet vocals, MP3 and silent playback. Use Space to pause, arrows to seek and the comma or period key to step a frame. No API key or voice model is needed.

| [01:51 · Six voices, one refrain](../astra/mv/proof.mjs) | [02:06 · Your night](../astra/mv/local-night.mjs) |
| --- | --- |
| ![Six dragons passing the refrain between them](frames/relay.jpg) | ![The day and night boundary passes over a city](frames/night.jpg) |

## Work on the film

- [Singable score](../astra/output/pdf/Astra-English.pdf) · [Subtitles and note timings](../timing/) · [Lossless mix and vocal stems](../media/)
- [Shot list](../astra/mv/score.mjs) · [Artwork and prompts](../astra/mv/ART.md) · [Scientific notes](../astra/mv/REVIEW.md)
- Run `npm test` to check the timeline, selected numerical examples and browser transport. Install FFmpeg for export. Try `npm run sample` for an 11-second excerpt or `npm run export:4k` for the entire film. See the [rendering guide](RENDER.md).

## Credits

Original music by Mili. Instrumental source by Fey Lord Robin, MIDI reference by acelessx and synthesized vocals with Gardanana’s **Nishiren Gard**. Special thanks to 真寻Mahiro for the renderer and Claude illustration, 西西弗斯的风车 (MisakaZentai) and RedStoneMan for inspiration, and 野生大K (yym8224961) for ASCII motion references. To OpenAI and everyone who has contributed to AI, thank you.

This is an unofficial, non-commercial fan work with AI-assisted lyrics, artwork, code and synthetic singing. It is independent of OpenAI, Mili and Anthropic. The [MIT license](../LICENSE) covers the code. Check [credits and terms](../CREDITS.md) before reusing the music, audio, art or other assets.
