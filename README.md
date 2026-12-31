# Flipzy

Flashcards for English vocabulary and speaking, with writing practice. Flip a card, say how well you knew it, and it comes back just before you'd forget it.

It's a static web page: no server and no build step. You only need an account, on GitHub, if you want sync.

## What it does

- **930 built-in cards** in five decks: workplace, everyday, native phrases, richer words and pronunciation
- **Three levels**: B1 intermediate, B2 upper intermediate and C1 advanced. Switch off any you don't need. The levels are a rough guide, not an official list.
- **Your own cards**, which you can add, edit and delete
- **Spaced repetition**: each card sits in a box from 1 to 7 and returns after 1, 3, 7, 16, 35, 75 or 150 days
- **Reading aloud**, using your browser's voice
- **One-minute talks** on everyday topics
- **Ten-minute writing** on everyday tasks, with word count, speed, sentence length and the words you repeat
- **Streaks, a daily goal, and a list of words that keep slipping**

## Measuring your level

Flipzy's numbers show how much and how fast you write, not whether it is correct. To measure that:

1. Get a starting level with the free [EF SET](https://efset.org/4-skill) test or [Cambridge Write & Improve](https://writeandimprove.com/).
2. For each saved piece, use **Copy for feedback**, paste it into Claude, and type in the number of mistakes. Flipzy shows mistakes for every 100 words.
3. Take the same test again every three months.

## Run it on your computer

Open `site/index.html` in a browser. To serve it the way GitHub Pages does:

```bash
python3 -m http.server 8000 --directory site
```

Then go to `http://localhost:8000`.

## Put it online

`.github/workflows/pages.yml` runs the tests and publishes the `site` folder on every push to `main`.

To turn it on, once: go to **Settings > Pages** in this repo and set **Source** to **GitHub Actions**.

## Your progress

Progress is saved in your browser. Unless you turn on sync, it stays on that device and nothing is sent anywhere. Clearing your browser data deletes it, so turn on sync or export a copy now and then.

### Sync and backup

Sync keeps your progress in `progress.json`, in a private GitHub repo of your own called `flipzy-data`. It's free, and every save is a commit, so you can go back to any earlier version.

Open **Progress > Sync** in Flipzy and follow the steps:

1. Make a private repo called `flipzy-data`.
2. Make a fine-grained token that can reach only that repo, with **Contents: Read and write**.
3. Paste the token into Flipzy, on each device.

Flipzy syncs when you open it, when you pause or finish, and when you leave. If two devices have both changed, it joins their work.

The token is kept in that browser and is only sent to GitHub. Other pages on the same `github.io` address could read it, so only publish pages there that you trust. If you lose a device, delete the token on GitHub.

### Files

You can also keep copies yourself, from **Progress > Settings**:

- **Export my progress** downloads one JSON file with everything in it.
- **Import a backup** adds that file to what you have, or replaces it.

## Files

```
site/                the web page, exactly as published
  index.html
  css/style.css
  js/decks.js        the built-in cards, one per line, grouped by level
  js/logic.js        scheduling, backup and sync rules, with no page or storage
  js/github.js       reads and saves progress in your private repo
  js/app.js          the page itself
  fonts/             Gabarito, under the SIL Open Font License
tests/               run with: node --test
```

## License

[Apache 2.0](LICENSE)
