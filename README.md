# Soukhya Birthday Story

A cinematic birthday tour through seven years of friendship: a passcode surprise, a video intro, a Wrapped-style recap, five show-library entries (“Friends” with 26 episodes, “Better Call Chinmay” with 18, “You” with 11, “Big Boss” with 24 video clips, and “Letter From Hue” with 6 keepsakes), a candle-blowing celebration with confetti, a separate rose bouquet, keepsake notes for later, and a personal letter.

The tour is presented as nine moments, from the passcode invitation through the closing replay. Each show has local photos, custom episode titles, and descriptions written to fit the memories. The visual direction uses a dark, red-accented streaming-inspired shell around the original friendship keepsakes, illustrations, and story.

## Run locally

```bash
npm ci
npm start
```

Open the local URL printed by Angular CLI (usually `http://localhost:4200/`).

## Media and public sharing

The GitHub Pages site and this repository are public. Anyone can view and download files in `public/private-media/`; the passcode is a playful front-end gate, not security for private information. Only publish photos, videos, and audio you have permission to share.

Git LFS stores the show's photos, videos, intro, and soundtrack, including files larger than GitHub's regular 100 MB file limit. Install Git LFS before adding new media:

```bash
git lfs install
```

The intro and background music are expected at:

- `public/private-media/soukhya-intro-licensed.mp4`
- `public/private-media/background-music-licensed.mp3`

The GitHub Actions workflow deploys the site to `https://chinmayhuddar.github.io/HBD/` after a push to `main`. The media files must be present in Git LFS for the deployed experience to load them.

## Personalize the story

- `birthdayYear` in `src/app/soukhya-state.service.ts` is set to `2004`.
- Add 26 Friends photos as `episode-01.jpg` through `episode-26.jpg` under `public/private-media/friends/`.
- Add 18 Better Call Chinmay photos as `episode-01.jpg` through `episode-18.jpg` under `public/private-media/better-call-chinmay/`.
- Add 11 You photos as `episode-01.jpg` through `episode-11.jpg` under `public/private-media/you/`.
- Add the 24 Big Boss clips under `public/private-media/big-boss/` using their hyphenated filenames.
- Add the 6 Letter From Hue images as `episode-01.jpg` through `episode-06.jpg` under `public/private-media/letter-from-hue/`.
- Review the letter and captions together with the photos; they are based only on the story shared so far.
- The cake, teddy bears, candles, roses, and keepsake notes are original illustrations/content in the app and can be personalized before sharing.
