#!/usr/bin/env python3
"""Mizu Japanese · voices for the Feed "Today" news hosts (Haru and Yuki).

Reads data/news.json, makes audio/news/<item id>/<NN>.mp3 for every line in each item's "talk",
sets "vo": 1 on items that got all their lines, and removes audio/news folders that today's file
no longer uses (so old days don't pile up).

Setup (once per machine, CPU is fine):
  python3 -m pip install kokoro-onnx soundfile
  ffmpeg must be installed.
The Kokoro model files (~350 MB) are downloaded to ~/.cache/kokoro on first run.

Run from the repo root:
  python3 tools/news-voice.py
"""
import json, shutil, subprocess, sys, tempfile, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NEWS = ROOT / "data" / "news.json"
OUT = ROOT / "audio" / "news"
CACHE = Path.home() / ".cache" / "kokoro"
REL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
FILES = ["kokoro-v1.0.onnx", "voices-v1.0.bin"]
# host -> (Kokoro English voice, speed)
VOICE = {"ハル": ("am_michael", 1.02), "ユキ": ("af_heart", 1.0)}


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
    import soundfile as sf
    d = json.loads(NEWS.read_text(encoding="utf-8"))
    items = [it for it in d.get("items", []) if it.get("id") and it.get("talk")]
    keep = {it["id"] for it in items}
    if OUT.exists():
        for p in OUT.iterdir():
            if p.is_dir() and p.name not in keep:
                shutil.rmtree(p)
    k = model()
    for it in items:
        it.pop("vo", None)
        folder = OUT / it["id"]
        folder.mkdir(parents=True, exist_ok=True)
        ok = True
        for i, (who, text) in enumerate(it["talk"]):
            voice, speed = VOICE.get(who, VOICE["ユキ"])
            mp3 = folder / f"{i + 1:02d}.mp3"
            try:
                samples, sr = k.create(text, voice=voice, speed=speed, lang="en-us")
                with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
                    sf.write(tmp.name, samples, sr)
                    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-ac", "1",
                                    "-b:a", "40k", str(mp3)], check=True)
                print("made", mp3.relative_to(ROOT), flush=True)
            except Exception as e:  # keep going; the site falls back to the browser voice
                ok = False
                print("failed", it["id"], i + 1, e, file=sys.stderr)
        if ok:
            it["vo"] = 1
    NEWS.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
