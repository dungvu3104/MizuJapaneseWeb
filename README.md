# Mizu Japanese

A Japanese study site that goes from JLPT N5 up to N1, one small step a day.

- Lessons with vocabulary, grammar notes, stories and quizzes (Minna no Nihongo order, then N3 to N1)
- Kanji with Hán Việt readings, meanings, parts and memory tips, plus stroke order practice
- Kana, special sounds, a Talk tab for speaking practice and a swipeable Feed of short clips
- Games: Sakura Run, Quick Quiz, Kanji Wizard, Kotoba Farm, Castle Sniper, Kotoba Tower Defense and more
- Progress is saved in your browser, with a backup download on the My data page

It is a plain static site: HTML, CSS and JavaScript with no framework and no build step.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Project layout

```
index.html              page markup; loads the styles and scripts below in order
favicon.ico
assets/icons/           site icons (tab icon, home screen icon, 192 and 512 px)
css/                    styles, split by area (base, games, feed, phone layouts, ...)
data/                   course content
  course.js             lesson titles (Vietnamese, English) and grammar points
  lessons.js            full lessons: words, grammar, stories, quizzes
  lesson-translations.js  Vietnamese translations for the lessons
  grammar-notes.js      extra grammar notes and examples, N5 to N1
  kanji.js              kanji table: Hán Việt, meaning, parts, memory tip
  kanjivg.js            stroke order data (KanjiVG, packed)
  special-sounds.js     long vowels, small っ, ん and other special sounds
  feed-scripts.js       skits and clip scripts for the Feed
  games.js              game catalog
js/                     app code, one file per feature
  core.js               shared helpers and speech
  state.js              saved progress
  quiz.js               quiz engine
  today*.js, lessons.js, kanji.js, kana.js, stories.js, review.js, garden.js
  games/                each game in its own file, plus shared scenery and the dojo shop
  feed/                 Feed tab and its animated clips
  me.js, wallpaper.js   My data page, theme, backups, wallpapers
  sounds.js, talk.js    special sounds and speaking practice
  router.js, main.js    tab order, events and start-up
tools/build-single.js   optional: bundles everything into one HTML file
```

The scripts are ordinary (non-module) scripts that share one global scope, so their order in `index.html` matters: data first, then `js/core.js`, then the features, and `js/main.js` last. Code that has to wait until every file is loaded goes through `afterLoad()` (defined in `js/core.js`), which `js/main.js` runs first.

## One-file build

```sh
node tools/build-single.js            # writes dist/mizu-japanese.html
```

## Notes

When it runs outside Claude, the daily story uses each lesson's own story and cloud save is off. Everything else works the same.

## Credits

- Lesson order and grammar points follow Minna no Nihongo as listed on [vnjpclub.com](https://www.vnjpclub.com/minna-no-nihongo/). Explanations, examples, stories and quizzes are written fresh.
- Kanji are taught part by part, the way [KanjiDamage](https://www.kanjidamage.com/) does it; the readings, breakdowns and tips here are written fresh.
- Stroke order data comes from [KanjiVG](https://kanjivg.tagaini.net/) by Ulrich Apel, CC BY-SA 3.0.
- English kanji meanings and readings (`data/kanji-en.js`) come from [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) by the Electronic Dictionary Research and Development Group, CC BY-SA 4.0. Rebuild with `node tools/make-kanji-en.js <kanji.json> .`

## Accounts and cloud save (Firebase)

Outside Claude, people can make a free account and sign in. The code is in `js/cloud-firebase.js` (Firebase calls and syncing) and `js/account.js` with `css/account.css` (the sign-in window and the Account card in Profile).

- **Ways in:** Google, or email and password. Sign up, sign in, forgot password (reset link by email), email confirmation link, change name, change email, change or add a password, sign out, delete account.
- **Where to find it:** the **Sign in** button in the site header while signed out, and the **Account** card at the top of Profile (Me).
- **Progress:** each person's progress saves to Firestore at `users/{uid}` and syncs live between their devices, newest change first. Progress made while signed out is added to the account the first time they sign in (lists are joined, scores keep the higher one). A device that held one account's copy never mixes it into another account. Signing out can keep a copy on the device or clear it.
- **Switching it on** (Firebase console, project settings stay out of this repo except the public web config):
  1. Authentication > Sign-in method: turn on **Google** and **Email/Password**.
  2. Authentication > Settings > Authorized domains: add `dungvu3104.github.io`.
  3. Project settings > Your apps > Web app > Config: paste `apiKey`, `authDomain`, `projectId` and `appId` into `js/firebase-config.js`.
  With `js/firebase-config.js` empty, progress stays in each browser as before and the sign-in window says accounts are coming soon.

Firestore security rules (Firebase console > Firestore Database > Rules) so each person can only read and write their own progress:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## English version, owner sign-in, paid plan and ads

- **Everyone sees English.** `js/lang.js` hides the Vietnamese text and swaps in English lesson titles (`data/course-en.js`) and English kanji meanings and readings (`data/kanji-en.js`).
- **The owner sees Vietnamese too.** When the site owner signs in with Google, the Me page shows an owner panel with a "Show Vietnamese" switch. The owner is decided by the Firestore rules in the Firebase console (only the owner's account can read `owner/check`), so no email is stored in this repo.
- **Owner panel** (`js/owner.js`), on the Me page under the sync card:
  - Paid plan: on or off, name, price, payment link and perks. Shown to everyone as "Your plan" when on.
  - Ads: on or off, AdSense publisher ID and ad unit ID. Ads never show for paid-plan users or inside games.
  - Give or remove a plan for a user ID (each user can copy theirs from their plan card), for a number of days or forever.
- **Firestore paths:** `users/{uid}` (each person's progress), `site/settings` (public read, owner write), `plans/{uid}` (owner writes, the person reads their own), `owner/check` (owner only).

## Feed › Today (daily news)

The Feed's **今日 Today** chip (js/feed/news.js, css/news.css) shows only for the signed-in owner (the same Firestore `owner/check` test as the owner panel; everyone else sees the Feed without it). It hides the chip only: `data/news.json` and `audio/news` are still public files. It is a Japanese-first daily news feed: today's
weather, a list of stories, then one card per story where Haru (ハル) and Yuki (ユキ) talk it through in
easy Japanese, with furigana, English and Vietnamese under each line, and a mini lesson (key words with
Hán Việt plus one grammar point). Everything comes from `data/news.json`, so a daily job only replaces
that file and `audio/news`.

```json
{
  "date": "YYYY-MM-DD", "updated": "YYYY-MM-DDTHH:MM:SS+07:00",
  "js": 10,
  "level": {"lesson": 7, "book": "Minna no Nihongo"},
  "items": [
    {"id": "YYYY-MM-DD-NN", "cat": "gacha|steam|dev|jobs",
     "title": "English headline", "sum": "2-3 sentences in English, your own words",
     "date": "YYYY-MM-DD", "src": "Site name", "url": "https://article",
     "yt": "11-char YouTube id from the publisher's own channel (optional)", "vt": "short video label (optional)",
     "ja": {"t": ["日本語の見出し", "にほんごのみだし"], "vi": "Vietnamese headline",
            "job": {"role": ["…", "…"], "jp": ["…", "…"], "pay": ["…", "…"], "exp": ["…", "…"]}},
     "talk": [["ユキ", "日本語の文", "にほんごのぶん", "English", "Tiếng Việt"], ["ハル", "…", "…", "…", "…"]],
     "learn": {"w": [["来ます", "きます", "come", "đến", "LAI"]],
               "g": {"p": "～で (by means of)", "l": 7, "en": "…", "vi": "…", "ex": ["メールでもらいます。", "メールでもらいます。", "I get it by mail."]}},
     "job": {"company": "", "city": "", "role": "", "jp": "", "pay": "", "exp": "", "visa": true, "move": true, "abroad": true}}
  ]
}
```

**Readings.** Every Japanese text comes as `[japanese, reading]`. The reading is the same text with each
kanji or number part written in hiragana and everything else copied exactly; it becomes the furigana and is
what gets spoken (`"1月1日に来ます。"` → `"いちがつついたちにきます。"`). A part that ends in a counter
(日 月 年 時 円 回 位 人) must end in that counter's reading. Put a comma between a number and a following
kanji word (`100万本、売れました`), since the two would otherwise be one part.

**Level: follow what the user is studying.** The user studies Minna no Nihongo in order with this channel's
daily lesson routine; its latest posts in the channel (and the lesson the user says they finished) give the
current lesson. Set `level.lesson` to the last lesson they finished and write the hosts' lines with only
grammar from lessons 1 to that lesson and mostly words from them (data/lessons.js lists each lesson's
words). Keep sentences short and polite (です/ます). Each story may use one or two new words; put them in
`learn.w` so they are taught. `learn.w` has 3-5 key words from the lines: `[word, reading, English,
Vietnamese, Hán Việt in capitals or "", lesson]`; the lesson number is only needed for grammar words
that aren't in a lesson's word list (～まで 4, ～も 1, ～と 4, dates like 7日 5). `learn.g` is one grammar point used in the lines, with `l` = the
Minna lesson that teaches it, preferring the newest lesson they've done; its `ex` is a sentence from the lines.
Translations must say what the Japanese says (not the English article).

On the device, each word is matched against data/lessons.js and the visitor's current lesson (`S.cur`) and
marked ✓ learned, ★ this lesson, → coming up or NEW; tapping a word says it. Vietnamese and Hán Việt show
only where the site shows Vietnamese.

**Voices.** Kokoro's Japanese voices (needs ffmpeg; Debian's system pip can't build unidic-lite, so use a
venv; the first run downloads about 350 MB of model files):

```
python3 -m venv ~/.cache/mizu-voice
~/.cache/mizu-voice/bin/pip install -U pip setuptools wheel
~/.cache/mizu-voice/bin/pip install "misaki[ja]" kokoro-onnx soundfile
~/.cache/mizu-voice/bin/python tools/news-voice.py
```

It checks every reading first (`--check` only checks) and stops on one that doesn't fit, then writes
`audio/news/<id>/jNN.mp3`, deletes folders for stories no longer in the file and sets `"vo": "j"`.
Commit `data/news.json` and `audio/news` together. Cards are sorted gacha → steam → dev → jobs. Videos play
through standard youtube.com embeds, nothing is re-hosted. Raise `js` (and `NWV` in news.js) only when the
data needs newer code: pages already open then reload once.
