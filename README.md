# Bored Feet Show

Astro site for Carlton Riffel and Craig Mooney’s podcast on AI for component manufacturers.

Episode entries live in `src/content/episodes/`. Use the sample episode as a starting point. Set `video` to a YouTube watch URL or an MP4 URL. Set `sample: false` for finished episodes. GitHub Actions renders the six-second sample from the cover and episode artwork. The public podcast feed includes published audio episodes only.

GitHub Actions builds and publishes changes to `main`. To add listen links, set the repository Actions variables `PODCAST_YOUTUBE_URL`, `PODCAST_SPOTIFY_URL`, `PODCAST_APPLE_URL`, and `PODCAST_RSS_URL` as those listings become available.

The original template’s license is in `LICENSE`.
