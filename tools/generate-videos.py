#!/usr/bin/env python3
"""
Generate vertical 9:16 HD (720x1280 @ 30fps) trivia explainer MP4 videos, poster thumbnails,
and WebVTT subtitles for Trivia Lab (also directly ready for YouTube Shorts, TikTok, and Instagram Reels)
from materials/explainer-videos.json and materials/questions.json.

Format (Phase 2 — explanation-only + silent HisatorNotebook ad end-card, SNS safe-zone layout):
  1. Intro (answer & core point right away — no quiz countdown)
  2. Background Knowledge Insights x 3 (animated SVG or data-driven infographics)
  3. Outro (key takeaways)
  4. Silent HisatorNotebook Ad End-Card (~3.5s, BGM + soft chime only, no voice narration)

Usage:
  python3 tools/generate-videos.py                           # Build all videos (720x1280 @ 30fps)
  python3 tools/generate-videos.py --id octopus,giraffe-neck # Build specific video(s)
  python3 tools/generate-videos.py --skip-existing           # Resume / build only missing videos
  python3 tools/generate-videos.py --fhd                     # Export at 1080x1920 Full HD @ 30fps
  python3 tools/generate-videos.py --id octopus --preview-frames /tmp/qa
"""

import argparse
import asyncio
import base64
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
QUESTIONS_PATH = ROOT / "materials" / "questions.json"
QUESTION_IMAGES_PATH = ROOT / "materials" / "question-images.json"
SCRIPTS_PATH = ROOT / "materials" / "explainer-videos.json"
TEMPLATE_PATH = ROOT / "tools" / "video-template.html"
EMOJI_DIR = ROOT / "dist" / "art" / "q"
AD_LOGO_PATH = ROOT / "materials" / "ad" / "hisator-logo.webp"
AD_SHOT_PATH = ROOT / "materials" / "ad" / "hisator-shot.webp"
OUT_DIR = ROOT / "dist" / "videos"

FPS = 30
SR = 48000
WIDTH = 720
HEIGHT = 1280
DEFAULT_VOICE = "ja-JP-NanamiNeural"
DEFAULT_RATE = "+7%"
AD_DURATION_SEC = 3.5
_AD_ENDCARD_CACHE: dict[float, dict[int, bytes]] = {}

CATEGORY_DISPLAY = {
    "生きもの": "生き物",
    "からだ": "体",
}

NOTE_FREQ = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00, "B5": 987.77,
    "C6": 1046.50, "D6": 1174.66, "E6": 1318.51, "G6": 1567.98, "A6": 1760.00, "D7": 2349.32,
}

KEY_SEMITONE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": -3}


def transpose(freq: float, semitones: int) -> float:
    return freq * (2.0 ** (semitones / 12.0))


def read_wav_stereo(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sw = wf.getsampwidth()
        sr = wf.getframerate()
        assert sr == SR and sw == 2, f"Unexpected wav format: sr={sr}, sw={sw}"
        raw = wf.readframes(wf.getnframes())
    arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch == 1:
        return np.stack([arr, arr], axis=1)
    return arr.reshape(-1, ch)[:, :2]


def write_wav_stereo(path: Path, stereo: np.ndarray) -> None:
    clipped = np.clip(stereo, -1.0, 1.0)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def load_ad_assets() -> dict:
    assets = {}
    if AD_LOGO_PATH.exists():
        b64 = base64.b64encode(AD_LOGO_PATH.read_bytes()).decode("ascii")
        assets["logo"] = f"data:image/webp;base64,{b64}"
    return assets


def load_emoji_svg(qid: str, entry: dict, q_images: dict) -> str | None:
    icon_name = entry.get("emojiIcon") or q_images.get(qid)
    if not icon_name:
        return None
    svg_path = EMOJI_DIR / f"{icon_name}.svg"
    if not svg_path.exists():
        return None
    return svg_path.read_text(encoding="utf-8")


# ==================== JAPANESE TTS NORMALIZATION ====================
def strip_markup(text: str) -> str:
    return re.sub(r"</?hl>", "", text)


def normalize_japanese_tts(text: str) -> str:
    """
    Safety filter to prevent common ja-JP-NanamiNeural misreadings of units, symbols,
    and decimal+day patterns while preserving hand-tuned natural phrasing.
    """
    s = strip_markup(text).replace("\n", "")
    # Decimal + 日 (e.g. 29.5日 -> 29.5にち)
    s = re.sub(r"(\d+\.\d+)日", r"\1にち", s)
    # Range wave dash between numbers/expressions
    s = re.sub(r"(\d+(?:\.\d+)?)[〜～](\d+(?:\.\d+)?)", r"\1から\2", s)
    # Common measurement units
    s = s.replace("℃", "ど")
    s = s.replace("%", "パーセント")
    s = s.replace("％", "パーセント")
    s = re.sub(r"(\d+(?:\.\d+)?)mmHg", r"\1ミリメートルエイチジー", s)
    s = re.sub(r"(\d+(?:\.\d+)?)Hz", r"\1ヘルツ", s)
    s = re.sub(r"(\d+(?:\.\d+)?)km", r"\1キロメートル", s)
    s = re.sub(r"(\d+(?:\.\d+)?)cm", r"\1センチメートル", s)
    s = re.sub(r"(\d+(?:\.\d+)?)mm", r"\1ミリメートル", s)
    s = re.sub(r"(\d+(?:\.\d+)?)m(\d+)", r"\1メートル\2", s)
    s = re.sub(r"(\d+(?:\.\d+)?)m(?![a-zA-Z])", r"\1メートル", s)
    s = re.sub(r"(\d+(?:\.\d+)?)g(?![a-zA-Z])", r"\1グラム", s)
    s = s.replace("＋", "プラス")
    s = s.replace("×", "かける")
    s = re.sub(r"\s+", " ", s).strip()
    return s


# ==================== PROCEDURAL AUDIO (BGM & SFX) ====================
def synth_rhodes_note(freq: float, dur: float, amp: float = 0.16) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.012, 1.0) * np.exp(-t * 3.1)
    tone = (
        1.0 * np.sin(2 * np.pi * freq * t)
        + 0.28 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 6.0)
        + 0.10 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 10.0)
    )
    return (tone * env * amp).astype(np.float32)


def synth_marimba_note(freq: float, dur: float = 0.24, amp: float = 0.13) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 16.0)
    tone = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * 28.0)
    return (tone * env * amp).astype(np.float32)


def synth_bass_note(freq: float, dur: float, amp: float = 0.17) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.015, 1.0) * np.exp(-t * 3.8)
    tone = 0.85 * np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 2.0 * t)
    return (tone * env * amp).astype(np.float32)


def synth_bgm(total_sec: float, key: str = "C") -> np.ndarray:
    """Warm, upbeat copyright-free edutainment stereo BGM loop."""
    semi = KEY_SEMITONE.get(key, 0)
    bpm = 110.0
    beat = 60.0 / bpm
    bar = beat * 4.0
    n_total = int(math.ceil(total_sec * SR))
    out = np.zeros((n_total, 2), dtype=np.float32)

    chords = [
        ("C3", ["C4", "E4", "G4", "B4"], ["E5", "G5", "B5", "G5"]),
        ("A3", ["A3", "C4", "E4", "G4"], ["E5", "A5", "G5", "E5"]),
        ("F3", ["F3", "A3", "C4", "E4"], ["A5", "C5", "E5", "G5"]),
        ("G3", ["G3", "B3", "D4", "E4"], ["B5", "G5", "D5", "E5"]),
    ]

    rng = np.random.default_rng(42 + abs(semi))
    num_bars = int(math.ceil(total_sec / bar)) + 1

    for b_idx in range(num_bars):
        bass_n, chord_ns, arp_ns = chords[b_idx % len(chords)]
        bar_start = b_idx * bar

        for offset_beats, dur_beats in [(0.0, 1.8), (2.5, 1.4)]:
            s = int((bar_start + offset_beats * beat) * SR)
            if s < n_total:
                sig = synth_bass_note(transpose(NOTE_FREQ[bass_n], semi), dur_beats * beat, 0.14)
                e = min(n_total, s + len(sig))
                out[s:e, 0] += sig[: e - s]
                out[s:e, 1] += sig[: e - s]

        for offset_beats, dur_beats, amp in [(0.0, 2.6, 0.065), (2.5, 1.4, 0.045)]:
            s = int((bar_start + offset_beats * beat) * SR)
            if s < n_total:
                for ci, cn in enumerate(chord_ns):
                    sig = synth_rhodes_note(transpose(NOTE_FREQ[cn], semi), dur_beats * beat, amp)
                    e = min(n_total, s + len(sig))
                    pan_l = 0.65 if ci % 2 == 0 else 0.35
                    out[s:e, 0] += sig[: e - s] * pan_l
                    out[s:e, 1] += sig[: e - s] * (1.0 - pan_l)

        for step in range(8):
            if step in (0, 2, 3, 5, 6):
                s = int((bar_start + step * 0.5 * beat) * SR)
                if s < n_total:
                    note = arp_ns[step % len(arp_ns)]
                    sig = synth_marimba_note(transpose(NOTE_FREQ[note], semi), 0.22, 0.064)
                    e = min(n_total, s + len(sig))
                    pan_l = 0.35 if step % 2 == 0 else 0.65
                    out[s:e, 0] += sig[: e - s] * pan_l
                    out[s:e, 1] += sig[: e - s] * (1.0 - pan_l)

        for step in range(8):
            s = int((bar_start + step * 0.5 * beat) * SR)
            n_sh = int(SR * 0.032)
            if s < n_total:
                t = np.arange(n_sh, dtype=np.float32) / SR
                noise = rng.standard_normal(n_sh).astype(np.float32)
                hp = np.diff(noise, prepend=0.0)
                amp = 0.016 if step % 2 == 1 else 0.007
                sh = hp * np.exp(-t * 95.0) * amp
                e = min(n_total, s + n_sh)
                out[s:e, 0] += sh[: e - s]
                out[s:e, 1] += sh[: e - s]

    fade_in = int(SR * 0.55)
    fade_out = int(SR * 1.15)
    if n_total > fade_in:
        out[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)[:, None]
    if n_total > fade_out:
        out[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)[:, None]
    return out


def synth_sfx(kind: str) -> np.ndarray:
    """Synthesize crisp stereo UI sound effects at 48kHz."""
    if kind == "whoosh":
        dur = 0.22
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        rng = np.random.default_rng(7)
        noise = rng.standard_normal(n).astype(np.float32)
        kernel = np.ones(18, dtype=np.float32) / 18.0
        soft = np.convolve(noise, kernel, mode="same")
        env = np.sin(np.pi * t / dur) ** 1.6
        sig = soft * env * 0.20
        return np.stack([sig, sig], axis=1)

    if kind == "pop":
        dur = 0.14
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        freq = 420.0 + 520.0 * (t / dur)
        phase = 2 * np.pi * np.cumsum(freq) / SR
        env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 28.0)
        sig = np.sin(phase) * env * 0.18
        return np.stack([sig, sig], axis=1)

    if kind == "sparkle":
        dur = 0.90
        n = int(SR * dur)
        out = np.zeros((n, 2), dtype=np.float32)
        freqs = [1046.5, 1318.5, 1568.0, 1975.5, 2093.0]
        for i, f in enumerate(freqs):
            s = int(i * 0.065 * SR)
            m = n - s
            t = np.arange(m, dtype=np.float32) / SR
            env = np.minimum(t / 0.005, 1.0) * np.exp(-t * 5.2)
            tone = np.sin(2 * np.pi * f * t) * env * 0.14
            pan = 0.35 + (i % 2) * 0.3
            out[s:, 0] += tone * pan
            out[s:, 1] += tone * (1.0 - pan)
        return out

    return np.zeros((1, 2), dtype=np.float32)


# ==================== TTS SYNTHESIS ====================
async def synthesize_line_tts(
    text: str, voice: str, rate: str, mp3_path: Path, sem: asyncio.Semaphore
) -> None:
    last_err = None
    for attempt in range(4):
        try:
            async with sem:
                comm = edge_tts.Communicate(text, voice=voice, rate=rate)
                await comm.save(str(mp3_path))
            if mp3_path.exists() and mp3_path.stat().st_size > 200:
                return
            last_err = RuntimeError("Empty TTS output")
        except Exception as err:
            last_err = err
        await asyncio.sleep(0.8 * (attempt + 1))
    raise RuntimeError(f"TTS failed after retries for {text!r}: {last_err}")


def mp3_to_trimmed_wav(mp3_path: Path, wav_path: Path) -> float:
    """Convert TTS MP3 to 48kHz stereo WAV with tight leading/trailing silence trim."""
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-i", str(mp3_path),
        "-af",
        "silenceremove=start_periods=1:start_threshold=-42dB:detection=peak,"
        "areverse,silenceremove=start_periods=1:start_threshold=-42dB:detection=peak,"
        "areverse,aresample=48000",
        "-ac", "2", "-ar", str(SR), "-sample_fmt", "s16",
        str(wav_path),
    ]
    subprocess.run(cmd, check=True)
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(SR)


async def generate_all_tts_lines(line_jobs: list, voice: str, rate: str) -> None:
    sem = asyncio.Semaphore(4)
    tasks = [synthesize_line_tts(job["tts"], voice, rate, job["mp3"], sem) for job in line_jobs]
    await asyncio.gather(*tasks)


def format_vtt_time(sec: float) -> str:
    sec = max(0.0, sec)
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60.0
    return f"{h:02d}:{m:02d}:{s:06.3f}"


# ==================== BUILD SINGLE VIDEO ====================
def build_video(
    entry: dict,
    question: dict,
    q_images: dict,
    ad_assets: dict,
    preview_dir: Path | None = None,
    scale: float = 1.0,
    page=None,
    cdp=None,
) -> float:
    qid = entry["id"]
    voice = entry.get("voice", DEFAULT_VOICE)
    rate = entry.get("rate", DEFAULT_RATE)
    bgm_key = entry.get("bgmKey", "C")
    cat_label = CATEGORY_DISPLAY.get(question["category"], question["category"])
    emoji_svg = load_emoji_svg(qid, entry, q_images)

    print(f"\n=== Building explainer video: {qid} ({cat_label}) ===", flush=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix=f"trivia_vid_{qid}_") as tmp_str:
        tmp = Path(tmp_str)

        # 1) Collect all spoken lines (intro -> insights -> outro; ad is silent)
        line_jobs = []

        def add_lines(scene_key: str, lines: list):
            idxs = []
            for item in lines:
                idx = len(line_jobs)
                raw_tts = item.get("tts") or strip_markup(item["text"])
                line_jobs.append({
                    "idx": idx,
                    "scene_key": scene_key,
                    "text": item["text"],
                    "tts": normalize_japanese_tts(raw_tts),
                    "mp3": tmp / f"line_{idx:02d}.mp3",
                    "wav": tmp / f"line_{idx:02d}.wav",
                })
                idxs.append(idx)
            return idxs

        intro_idxs = add_lines("intro", entry["intro"]["lines"])
        insight_idxs = [add_lines(f"insight_{i}", ins["lines"]) for i, ins in enumerate(entry["insights"])]
        outro_idxs = add_lines("outro", entry["outro"]["lines"])

        # 2) Synthesize all narration lines concurrently (thread-safe when Playwright holds an active loop)
        print(f"  [1/4] Synthesizing {len(line_jobs)} Japanese TTS lines ({voice}, {rate})...", flush=True)
        try:
            asyncio.get_running_loop()
            loop_running = True
        except RuntimeError:
            loop_running = False
        if loop_running:
            from concurrent.futures import ThreadPoolExecutor
            with ThreadPoolExecutor(max_workers=1) as tex:
                tex.submit(asyncio.run, generate_all_tts_lines(line_jobs, voice, rate)).result()
        else:
            asyncio.run(generate_all_tts_lines(line_jobs, voice, rate))
        for job in line_jobs:
            job["dur"] = mp3_to_trimmed_wav(job["mp3"], job["wav"])

        # 3) Construct deterministic timeline (no quiz countdown, silent HisatorNotebook ad at end)
        scenes = []
        captions = []
        voice_events = []
        sfx_events = []
        cursor = 0.0

        def schedule_lines(idxs: list, lead_pad: float = 0.16, inter_gap: float = 0.16, tail_pad: float = 0.24):
            nonlocal cursor
            cursor += lead_pad
            for k, idx in enumerate(idxs):
                job = line_jobs[idx]
                st = cursor
                en = cursor + job["dur"]
                voice_events.append({"start": st, "end": en, "wav": job["wav"]})
                captions.append({"start": st, "end": en, "text": job["text"]})
                cursor = en + (inter_gap if k < len(idxs) - 1 else 0.0)
            cursor += tail_pad

        # Act 1: INTRO (immediate answer + core topic)
        sc_start = cursor
        sfx_events.append((0.03, "whoosh"))
        sfx_events.append((0.14, "pop"))
        schedule_lines(intro_idxs, lead_pad=0.16, inter_gap=0.15, tail_pad=0.26)
        scenes.append({"type": "intro", "hudLabel": "解説", "start": sc_start, "end": cursor})

        # Acts 2-4: BACKGROUND KNOWLEDGE INSIGHTS
        n_ins = len(entry["insights"])
        for i, idxs in enumerate(insight_idxs):
            sc_start = cursor
            sfx_events.append((sc_start + 0.02, "whoosh"))
            sfx_events.append((sc_start + 0.12, "pop"))
            schedule_lines(idxs, lead_pad=0.15, inter_gap=0.15, tail_pad=0.24)
            scenes.append({
                "type": "insight",
                "insightIndex": i,
                "hudLabel": f"深掘り {i + 1}/{n_ins}",
                "start": sc_start,
                "end": cursor,
            })

        # Act 5: OUTRO
        sc_start = cursor
        sfx_events.append((sc_start + 0.04, "sparkle"))
        schedule_lines(outro_idxs, lead_pad=0.16, inter_gap=0.14, tail_pad=0.40)
        scenes.append({"type": "outro", "hudLabel": "まとめ", "start": sc_start, "end": cursor})

        # Act 6: SILENT HISATORNOTEBOOK AD END-CARD (no TTS, BGM swells gently + sparkle)
        ad_start = cursor
        sfx_events.append((ad_start + 0.04, "whoosh"))
        sfx_events.append((ad_start + 0.16, "sparkle"))
        cursor += AD_DURATION_SEC
        scenes.append({"type": "ad", "hudLabel": "PR", "start": ad_start, "end": cursor})

        total_dur = round(cursor, 3)
        total_frames = int(math.ceil(total_dur * FPS))
        print(
            f"  [2/4] Mixing stereo soundtrack (duration={total_dur:.2f}s, {total_frames} frames @ {FPS}fps)...",
            flush=True,
        )

        # 4) Mix BGM + ducking + Voice + SFX
        n_samples = int(math.ceil(total_dur * SR)) + SR // 4
        bgm = synth_bgm(n_samples / float(SR), key=bgm_key)
        voice_mix = np.zeros((n_samples, 2), dtype=np.float32)
        sfx_mix = np.zeros((n_samples, 2), dtype=np.float32)

        duck_env = np.ones(n_samples, dtype=np.float32) * 0.50
        for ev in voice_events:
            v_arr = read_wav_stereo(ev["wav"])
            peak = float(np.max(np.abs(v_arr))) or 1.0
            v_arr = v_arr * (0.78 / peak)
            s = int(ev["start"] * SR)
            e = min(n_samples, s + len(v_arr))
            voice_mix[s:e] += v_arr[: e - s]

            ds = max(0, s - int(0.06 * SR))
            de = min(n_samples, e + int(0.16 * SR))
            duck_env[ds:de] = 0.21

        smooth_len = int(0.08 * SR)
        duck_smooth = np.convolve(duck_env, np.ones(smooth_len, dtype=np.float32) / smooth_len, mode="same")

        sfx_cache = {}
        for ts, kind in sfx_events:
            if kind not in sfx_cache:
                sfx_cache[kind] = synth_sfx(kind)
            arr = sfx_cache[kind]
            s = int(ts * SR)
            if s < n_samples:
                e = min(n_samples, s + len(arr))
                sfx_mix[s:e] += arr[: e - s]

        master = voice_mix + bgm[:n_samples] * duck_smooth[:, None] + sfx_mix
        master_peak = float(np.max(np.abs(master))) or 1.0
        if master_peak > 0.92:
            master = master * (0.92 / master_peak)
        master = np.tanh(master * 1.08) / math.tanh(1.08)
        audio_wav = tmp / "master.wav"
        write_wav_stereo(audio_wav, master[: int(total_dur * SR)])

        # 5) Write WebVTT subtitles (narration only; silent ad has no captions)
        vtt_path = OUT_DIR / f"{qid}.vtt"
        vtt_lines = ["WEBVTT", ""]
        for ci, cap in enumerate(captions, 1):
            vtt_lines.append(str(ci))
            vtt_lines.append(f"{format_vtt_time(cap['start'])} --> {format_vtt_time(cap['end'])}")
            vtt_lines.append(strip_markup(cap["text"]))
            vtt_lines.append("")
        vtt_path.write_text("\n".join(vtt_lines), encoding="utf-8")

        # 6) Render poster + 24fps frames (540x960) via headless Chromium -> ffmpeg
        spec = {
            "id": qid,
            "title": entry["title"],
            "posterHeadline": entry.get("posterHeadline", entry["title"]),
            "posterSub": entry.get("posterSub", entry["summary"]),
            "summary": entry["summary"],
            "topics": entry.get("topics", []),
            "categoryLabel": cat_label,
            "theme": entry["theme"],
            "intro": entry["intro"],
            "insights": entry["insights"],
            "outro": entry["outro"],
            "emojiSvg": emoji_svg,
            "adAssets": ad_assets,
            "scenes": scenes,
            "captions": captions,
            "totalDuration": total_dur,
        }

        mp4_path = OUT_DIR / f"{qid}.mp4"
        mp4_tmp_path = OUT_DIR / f".{qid}.tmp.mp4"
        poster_path = OUT_DIR / f"{qid}.jpg"
        out_w = int(round(WIDTH * scale))
        out_h = int(round(HEIGHT * scale))

        print(f"  [3/4] Rendering poster & {total_frames} vertical frames ({out_w}x{out_h} @ {FPS}fps)...", flush=True)

        def _render_with_page(pg, cdp_sess):
            pg.evaluate("(spec) => window.initVideo(spec)", spec)

            # Capture crisp cover poster
            pg.evaluate("() => window.renderPoster()")
            poster_res = cdp_sess.send("Page.captureScreenshot", {"format": "jpeg", "quality": 85})
            poster_path.write_bytes(base64.b64decode(poster_res["data"]))

            # Optional QA preview frames
            if preview_dir:
                preview_dir.mkdir(parents=True, exist_ok=True)
                shutil.copy2(poster_path, preview_dir / f"{qid}_00_poster.jpg")
                for si, sc in enumerate(scenes, 1):
                    mid_t = sc["start"] + (sc["end"] - sc["start"]) * 0.72
                    pg.evaluate("(t) => window.renderFrame(t)", mid_t)
                    r = cdp_sess.send("Page.captureScreenshot", {"format": "jpeg", "quality": 88})
                    (preview_dir / f"{qid}_{si:02d}_{sc['type']}.jpg").write_bytes(base64.b64decode(r["data"]))

            # Stream all frames directly into ffmpeg (SNS-compatible H.264 Main L4.0 + AAC 128k 48kHz stereo)
            ff_cmd = [
                "ffmpeg", "-y", "-v", "error",
                "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(FPS), "-i", "pipe:0",
                "-i", str(audio_wav),
                "-c:v", "libx264", "-profile:v", "main", "-level", "4.0",
                "-pix_fmt", "yuv420p", "-crf", "27", "-preset", "veryfast",
                "-r", str(FPS),
                "-c:a", "aac", "-b:a", "128k", "-ar", str(SR), "-ac", "2",
                "-movflags", "+faststart",
                "-shortest",
                str(mp4_tmp_path),
            ]
            proc = subprocess.Popen(ff_cmd, stdin=subprocess.PIPE)
            assert proc.stdin is not None
            try:
                last_frame_bytes = None
                captured = 0
                ad_cache = _AD_ENDCARD_CACHE.setdefault(scale, {})
                for fi in range(total_frames):
                    t_sec = fi / float(FPS)
                    if t_sec >= ad_start:
                        ad_fi = int(round((t_sec - ad_start) * FPS))
                        cached_bytes = ad_cache.get(ad_fi)
                        if cached_bytes is not None:
                            last_frame_bytes = cached_bytes
                        else:
                            changed = pg.evaluate("(t) => window.renderFrame(t)", t_sec)
                            if changed is not False or last_frame_bytes is None:
                                res = cdp_sess.send(
                                    "Page.captureScreenshot",
                                    {"format": "jpeg", "quality": 85, "optimizeForSpeed": True},
                                )
                                last_frame_bytes = base64.b64decode(res["data"])
                                captured += 1
                            ad_cache[ad_fi] = last_frame_bytes
                    else:
                        changed = pg.evaluate("(t) => window.renderFrame(t)", t_sec)
                        if changed is not False or last_frame_bytes is None:
                            res = cdp_sess.send(
                                "Page.captureScreenshot",
                                {"format": "jpeg", "quality": 85, "optimizeForSpeed": True},
                            )
                            last_frame_bytes = base64.b64decode(res["data"])
                            captured += 1
                    proc.stdin.write(last_frame_bytes)
                    if (fi + 1) % 450 == 0 or fi + 1 == total_frames:
                        print(
                            f"    [{qid}] frame {fi + 1}/{total_frames} ({(fi + 1) * 100 // total_frames}%, {captured} rendered)",
                            flush=True,
                        )
            finally:
                proc.stdin.close()
                ret = proc.wait()
                if ret != 0:
                    mp4_tmp_path.unlink(missing_ok=True)
                    raise RuntimeError(f"ffmpeg failed with exit code {ret}")
            mp4_tmp_path.replace(mp4_path)

        if page is not None and cdp is not None:
            _render_with_page(page, cdp)
        else:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                try:
                    pg = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=scale)
                    pg.goto(TEMPLATE_PATH.as_uri(), wait_until="load")
                    cdp_sess = pg.context.new_cdp_session(pg)
                    _render_with_page(pg, cdp_sess)
                finally:
                    browser.close()

        mb = mp4_path.stat().st_size / (1024 * 1024)
        kb_poster = poster_path.stat().st_size / 1024.0
        print(
            f"  [4/4] Done! {mp4_path.name} ({mb:.2f} MB, {total_dur:.1f}s) + {poster_path.name} ({kb_poster:.0f} KB)",
            flush=True,
        )
        return total_dur


def render_posters_only(targets: list, q_by_id: dict, q_images: dict, ad_assets: dict, scale: float = 1.0) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=scale)
        page.goto(TEMPLATE_PATH.as_uri(), wait_until="load")
        cdp = page.context.new_cdp_session(page)
        for entry in targets:
            qid = entry["id"]
            q = q_by_id[qid]
            cat_label = CATEGORY_DISPLAY.get(q["category"], q["category"])
            spec = {
                "id": qid,
                "title": entry["title"],
                "posterHeadline": entry.get("posterHeadline", entry["title"]),
                "posterSub": entry.get("posterSub", entry["summary"]),
                "summary": entry["summary"],
                "topics": entry.get("topics", []),
                "categoryLabel": cat_label,
                "theme": entry["theme"],
                "intro": entry["intro"],
                "insights": entry["insights"],
                "outro": entry["outro"],
                "emojiSvg": load_emoji_svg(qid, entry, q_images),
                "adAssets": ad_assets,
                "scenes": [],
                "captions": [],
                "totalDuration": 1.0,
            }
            page.evaluate("(spec) => { window.initVideo(spec); window.renderPoster(); }", spec)
            poster_res = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 90})
            poster_path = OUT_DIR / f"{qid}.jpg"
            poster_path.write_bytes(base64.b64decode(poster_res["data"]))
            print(f"  Poster rendered: {poster_path.name} ({poster_path.stat().st_size / 1024:.0f} KB)")
        browser.close()


def is_already_hd_sns(mp4_path: Path, min_w: int, min_h: int, min_fps: float = 29.0) -> bool:
    if not mp4_path.exists():
        return False
    try:
        out = subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-select_streams", "v:0",
                "-show_entries", "stream=width,height,r_frame_rate",
                "-of", "csv=p=0", str(mp4_path),
            ],
            text=True,
        ).strip()
        parts = out.split(",")
        if len(parts) < 3:
            return False
        w, h = int(parts[0]), int(parts[1])
        num, den = (parts[2].split("/") + ["1"])[:2]
        fps = float(num) / float(den)
        return w >= min_w and h >= min_h and fps >= min_fps
    except Exception:
        return False


def _worker_build_batch(args_tuple):
    batch, q_images, ad_assets, preview_dir_str, scale = args_tuple
    pdir = Path(preview_dir_str) if preview_dir_str else None
    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        try:
            page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=scale)
            page.goto(TEMPLATE_PATH.as_uri(), wait_until="load")
            cdp = page.context.new_cdp_session(page)
            for entry, question in batch:
                dur = build_video(
                    entry,
                    question,
                    q_images,
                    ad_assets,
                    preview_dir=pdir,
                    scale=scale,
                    page=page,
                    cdp=cdp,
                )
                results.append((entry["id"], dur))
        finally:
            browser.close()
    return results


def main() -> None:
    from concurrent.futures import ProcessPoolExecutor

    parser = argparse.ArgumentParser(description="Generate Trivia Lab explainer videos (SNS-ready 9:16 HD @ 30fps)")
    parser.add_argument("--id", help="Generate specific question ID(s), comma-separated (e.g. octopus,giraffe-neck)")
    parser.add_argument("--preview-frames", help="Optional directory to save key QA scene screenshots")
    parser.add_argument("--posters-only", action="store_true", help="Only regenerate poster JPG thumbnails")
    parser.add_argument("--skip-existing", action="store_true", help="Skip IDs that already have .mp4, .jpg, and .vtt")
    parser.add_argument("--skip-hd", action="store_true", help="Skip IDs whose .mp4 already matches target HD resolution and 30fps")
    parser.add_argument("--fhd", action="store_true", help="Render at 1080x1920 Full HD instead of 720x1280 HD")
    parser.add_argument("--workers", type=int, default=2, help="Parallel worker processes (default: 2)")
    args = parser.parse_args()

    scale = 1.5 if args.fhd else 1.0
    target_w = int(round(WIDTH * scale))
    target_h = int(round(HEIGHT * scale))

    questions = json.loads(QUESTIONS_PATH.read_text(encoding="utf-8"))
    q_by_id = {q["id"]: q for q in questions}
    q_images = json.loads(QUESTION_IMAGES_PATH.read_text(encoding="utf-8")) if QUESTION_IMAGES_PATH.exists() else {}
    ad_assets = load_ad_assets()
    entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))

    if args.id:
        want = {x.strip() for x in args.id.split(",") if x.strip()}
        targets = [e for e in entries if e["id"] in want]
    else:
        targets = list(entries)

    if not targets:
        sys.exit(f"Error: no video script found for id={args.id!r}")

    for entry in targets:
        if entry["id"] not in q_by_id:
            sys.exit(f"Error: question id={entry['id']!r} not found in materials/questions.json")

    if args.posters_only:
        render_posters_only(targets, q_by_id, q_images, ad_assets, scale=scale)
        return

    if args.skip_existing or args.skip_hd:
        filtered = []
        for e in targets:
            qid = e["id"]
            mp4_p = OUT_DIR / f"{qid}.mp4"
            has_all = mp4_p.exists() and (OUT_DIR / f"{qid}.jpg").exists() and (OUT_DIR / f"{qid}.vtt").exists()
            if has_all and (not args.skip_hd or is_already_hd_sns(mp4_p, target_w, target_h)):
                print(f"Skipping existing video: {qid}")
            else:
                filtered.append(e)
        targets = filtered
        if not targets:
            print("All target videos already exist.")
            return

    durations = {}
    workers = max(1, min(args.workers, len(targets)))
    if workers == 1:
        res = _worker_build_batch(([(e, q_by_id[e["id"]]) for e in targets], q_images, ad_assets, args.preview_frames, scale))
        for qid, dur in res:
            durations[qid] = dur
    else:
        # Round-robin distribute across worker batches so each worker reuses one Chromium instance
        buckets = [[] for _ in range(workers)]
        for idx, e in enumerate(targets):
            buckets[idx % workers].append((e, q_by_id[e["id"]]))
        jobs = [(b, q_images, ad_assets, args.preview_frames, scale) for b in buckets if b]
        with ProcessPoolExecutor(max_workers=len(jobs)) as ex:
            for batch_res in ex.map(_worker_build_batch, jobs):
                for qid, dur in batch_res:
                    durations[qid] = dur

    latest_entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    updated = False
    for entry in latest_entries:
        if entry["id"] in durations:
            new_dur = int(round(durations[entry["id"]]))
            if entry.get("duration") != new_dur:
                entry["duration"] = new_dur
                updated = True

    if updated:
        SCRIPTS_PATH.write_text(json.dumps(latest_entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"\nUpdated duration metadata in {SCRIPTS_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
