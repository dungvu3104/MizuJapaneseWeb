#!/usr/bin/env python3
"""Mizu Japanese · Japanese voices for the Feed "Today" news hosts (Haru and Yuki).

Each item in data/news.json has "talk": a list of [speaker, japanese, reading, english, vietnamese]
  speaker  "ハル" (Haru, male) or "ユキ" (Yuki, female)
  japanese the line as shown, e.g. "1月1日に登場します。"
  reading  the same line with every kanji/number part written in hiragana and everything else
           copied as it is, e.g. "いちがつついたちにとうじょうします。" (this becomes the furigana)
  english, vietnamese  translations shown under the line

The script checks every reading (talk lines, ja.t, ja.job, learn words and the grammar example), makes audio/news/<item id>/jNN.mp3 with Kokoro's Japanese
voices, sets "vo": "j" on items that got all their lines, and deletes audio/news folders that
today's file no longer uses.

Setup (once per machine; Debian's system pip can't build unidic-lite, so use a venv):
  python3 -m venv ~/.cache/mizu-voice
  ~/.cache/mizu-voice/bin/pip install -U pip setuptools wheel
  ~/.cache/mizu-voice/bin/pip install "misaki[ja]" kokoro-onnx soundfile
  ffmpeg must be installed. The Kokoro model files (~350 MB) download to ~/.cache/kokoro.

Run from the repo root:
  ~/.cache/mizu-voice/bin/python tools/news-voice.py          # check readings, then make voices
  ~/.cache/mizu-voice/bin/python tools/news-voice.py --check  # only check readings
"""
import json, re, shutil, subprocess, sys, tempfile, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NEWS = ROOT / "data" / "news.json"
OUT = ROOT / "audio" / "news"
CACHE = Path.home() / ".cache" / "kokoro"
REL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
FILES = ["kokoro-v1.0.onnx", "voices-v1.0.bin"]
VOICE = {"ハル": ("jm_kumo", 1.0), "ユキ": ("jf_alpha", 1.0)}  # Kokoro Japanese voices
KRE = re.compile(r"[一-鿿々〇0-9０-９]")  # same as KRE in js/reading.js
LATIN = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "エー ビー シー ディー イー エフ ジー エイチ アイ ジェー ケー エル エム エヌ オー ピー キュー アール エス ティー ユー ブイ ダブリュー エックス ワイ ゼット".split()))


def to_h(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)


# A kanji/number run that ends in a counter must have a reading that ends like that counter, so that
# "12月15日に" splits as 12月15日 = じゅうにがつじゅうごにち and not じゅう + に. Same rule as nwAlign in js/feed/news.js.
END = {"日": "(?:にち|か|たち)", "月": "(?:がつ|げつ|つき)", "年": "(?:ねん|とし)", "時": "じ", "円": "えん", "回": "かい", "位": "い", "人": "(?:にん|り|ひと|じん)"}


def align(jp, rd):
    """Like align() in js/reading.js, with the counter rule above: [(text, reading or '')] or None."""
    r = to_h(re.sub(r"[\s　]", "", rd))
    runs = []
    for ch in jp:
        k = bool(KRE.match(ch))
        if runs and runs[-1][0] == k:
            runs[-1][1] += ch
        else:
            runs.append([k, ch])
    if not any(k for k, _ in runs):
        return [(jp, "")]
    def grp(t):
        e = END.get(t[-1])
        return f"(.+?{e})" if e and len(t) > 1 else "(.+?)"
    pat = "^" + "".join(grp(t) if k else "(" + re.escape(to_h(re.sub(r"[\s　]", "", t))) + ")" for k, t in runs) + "$"
    m = re.match(pat, r)
    if not m:
        return None
    return [(t, m.group(i + 1) if k else "") for i, (k, t) in enumerate(runs)]


def say_text(segs):
    s = "".join(r or t for t, r in segs)
    s = re.sub(r"(?<=\S)\.(?=\S)", "てん", s)
    return re.sub(r"[A-Za-z]", lambda m: LATIN.get(m.group(0).upper(), m.group(0)), s)


def model():
    CACHE.mkdir(parents=True, exist_ok=True)
    for f in FILES:
        p = CACHE / f
        if not p.exists() or p.stat().st_size < 1_000_000:
            print("downloading", f, flush=True)
            urllib.request.urlretrieve(REL + f, p)
    from kokoro_onnx import Kokoro
    return Kokoro(str(CACHE / FILES[0]), str(CACHE / FILES[1]))


def main():
    d = json.loads(NEWS.read_text(encoding="utf-8"))
    items = [it for it in d.get("items", []) if it.get("id") and it.get("talk")]
    bad = 0

    def chk(where, pair):
        nonlocal bad
        if not (isinstance(pair, list) and len(pair) >= 2 and align(pair[0], pair[1]) is not None):
            print(f"{where}: reading doesn't fit the Japanese: {pair}", file=sys.stderr); bad += 1

    for it in items:
        for i, line in enumerate(it["talk"]):
            if len(line) < 4 or line[0] not in VOICE:
                print(f"{it['id']} line {i+1}: needs [speaker, japanese, reading, english, vietnamese]", file=sys.stderr); bad += 1
            else:
                chk(f"{it['id']} line {i+1}", line[1:3])
        ja = it.get("ja") or {}
        if ja.get("t"):
            chk(f"{it['id']} ja.t", ja["t"])
        for k, v in (ja.get("job") or {}).items():
            chk(f"{it['id']} ja.job.{k}", v)
        lr = it.get("learn") or {}
        for w in lr.get("w", []):
            chk(f"{it['id']} learn word {w[0]}", w[:2])
        if lr.get("g", {}).get("ex"):
            chk(f"{it['id']} learn grammar example", lr["g"]["ex"])
    if bad:
        sys.exit(f"{bad} line(s) to fix in data/news.json")
    print("readings ok")
    if "--check" in sys.argv:
        return
    import soundfile as sf
    from misaki import ja
    g2p = ja.JAG2P()
    keep = {it["id"] for it in items}
    if OUT.exists():
        for p in OUT.iterdir():
            if p.is_dir() and p.name not in keep:
                shutil.rmtree(p)
    k = model()
    for it in items:
        it.pop("vo", None)
        folder = OUT / it["id"]
        if folder.exists():
            shutil.rmtree(folder)
        folder.mkdir(parents=True)
        ok = True
        for i, (who, jp, rd, en, *_) in enumerate(it["talk"]):
            voice, speed = VOICE[who]
            mp3 = folder / f"j{i + 1:02d}.mp3"
            try:
                ph = g2p(say_text(align(jp, rd)))
                ph = ph[0] if isinstance(ph, tuple) else ph
                samples, sr = k.create(ph, voice=voice, speed=speed, is_phonemes=True)
                with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
                    sf.write(tmp.name, samples, sr)
                    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-ac", "1",
                                    "-b:a", "40k", str(mp3)], check=True)
                print("made", mp3.relative_to(ROOT), flush=True)
            except Exception as e:  # keep going; the site falls back to the browser voice
                ok = False
                print("failed", it["id"], i + 1, e, file=sys.stderr)
        if ok:
            it["vo"] = "j"
    NEWS.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
