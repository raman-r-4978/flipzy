# Flipzy

Flashcards for English vocabulary and speaking. Flip a card, say how well you knew it, and it comes back just before you'd forget it.

It's a static web page: no server, no build step and no account.

## What it does

- **500 built-in cards** in five decks: workplace, everyday, native phrases, richer words and pronunciation
- **Three levels**: B1 intermediate, B2 upper intermediate and C1 advanced. Switch off any you don't need. The levels are a rough guide, not an official list.
- **Your own cards**, which you can add, edit and delete
- **Spaced repetition**: each card sits in a box from 1 to 7 and returns after 1, 3, 7, 16, 35, 75 or 150 days
- **Reading aloud**, using your browser's voice
- **One-minute talks** on everyday topics
- **Streaks, a daily goal, and a list of words that keep slipping**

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

Progress is saved in your browser, on that device only. Nothing is sent anywhere. Clearing your browser data deletes it, so export a copy now and then from **Progress > Settings**.

- **Export my progress** downloads one JSON file with everything in it.
- **Import a backup** adds that file to what you have, or replaces it.

## Files

```
site/                the web page, exactly as published
  index.html
  css/style.css
  js/decks.js        the built-in cards, one per line, grouped by level
  js/logic.js        scheduling and backup rules, with no page or storage
  js/app.js          the page itself
  fonts/             Gabarito, under the SIL Open Font License
tests/               run with: node --test
```

## License

[Apache 2.0](LICENSE)
