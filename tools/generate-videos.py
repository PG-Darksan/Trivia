#!/usr/bin/env python3
"""
Generate vertical 9:16 HD (720x1280 @ 30fps) trivia explainer MP4 videos, poster thumbnails,
and WebVTT subtitles for Trivia Lab (YouTube Shorts, TikTok, and Instagram Reels ready)
from materials/explainer-videos.json (+ optional materials/video-specs/*.json overlays)
and materials/questions.json.

v2 Visual Explainer Architecture:
  - 8 distinct category visual skins (atlas, blueprint, cosmos, naturalist, chronicle, studio, stadium, marquee)
  - 7 distinct copyright-free procedural stereo BGM styles + contextual SFX + dual Japanese voices
  - True offline cartographic maps (Natural Earth 50m/110m + Japan 47 prefectures + locator inset)
  - 15+ narration-beat-synced visual diagram engines + bespoke animated SVG scenes
  - Preserved ~60s 4-act structure (Intro -> 3 Background Insights -> Outro -> Silent HisatorNotebook Ad End-Card)

Usage:
  python3 tools/generate-videos.py --only-v2 --workers 4
  python3 tools/generate-videos.py --id geo-diomede-islands --preview-frames /tmp/qa
  python3 tools/generate-videos.py --only-v2 --skip-existing --workers 4
"""

import argparse
import asyncio
import base64
import hashlib
import json
import math
import os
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
SPECS_DIR = ROOT / "materials" / "video-specs"
# Videos already published on the YouTube channel are embedded on the site, and their MP4 is not kept
YOUTUBE_MAP_PATH = ROOT / "materials" / "explainer-youtube.json"
TEMPLATE_PATH = ROOT / "tools" / "video-template.html"
EMOJI_DIR = ROOT / "dist" / "art" / "q"
AD_LOGO_PATH = ROOT / "materials" / "ad" / "hisator-logo.webp"
OUT_DIR = ROOT / "dist" / "videos"
TTS_CACHE_DIR = Path(tempfile.gettempdir()) / "trivia_tts_cache_v2"

FPS = 30
SR = 48000
WIDTH = 720
HEIGHT = 1280
DEFAULT_VOICE = "ja-JP-NanamiNeural"
MALE_VOICE = "ja-JP-KeitaNeural"
DEFAULT_RATE = "+7%"
AD_DURATION_SEC = 3.5
_AD_ENDCARD_CACHE: dict[tuple[float, int], dict[int, bytes]] = {}

CATEGORY_DISPLAY = {
    "生きもの": "生き物",
    "からだ": "体",
}

CATEGORY_SKIN = {
    "地理": "atlas",
    "生きもの": "naturalist",
    "植物": "naturalist",
    "食と生活": "naturalist",
    "天文": "cosmos",
    "科学": "blueprint",
    "からだ": "blueprint",
    "歴史": "chronicle",
    "言葉と文化": "chronicle",
    "音楽": "studio",
    "有名曲": "studio",
    "スポーツ・五輪": "stadium",
    "アニメ": "marquee",
    "ドラマ": "marquee",
    "映画": "marquee",
    "声優": "marquee",
    "企業・人物": "chronicle",
    "お笑い・賞レース": "marquee",
}

CATEGORY_BGM = {
    "地理": "expedition",
    "歴史": "expedition",
    "科学": "lab",
    "からだ": "lab",
    "天文": "cosmos",
    "生きもの": "nature",
    "植物": "nature",
    "食と生活": "nature",
    "音楽": "salon",
    "言葉と文化": "salon",
    "企業・人物": "salon",
    "スポーツ・五輪": "stadium",
    "アニメ": "pop",
    "ドラマ": "pop",
    "映画": "pop",
    "有名曲": "pop",
    "声優": "pop",
    "お笑い・賞レース": "pop",
}

SKIN_DEFAULT_THEME = {
    "atlas":      {"bg1": "#071A26", "bg2": "#11374D", "accent": "#FFDA4D", "secondary": "#2DD4BF", "highlight": "#38BDF8", "coral": "#FB7185"},
    "naturalist": {"bg1": "#082420", "bg2": "#12423A", "accent": "#FFDA4D", "secondary": "#34D399", "highlight": "#38BDF8", "coral": "#FB7185"},
    "cosmos":     {"bg1": "#070B1E", "bg2": "#16204A", "accent": "#FDE047", "secondary": "#818CF8", "highlight": "#38BDF8", "coral": "#F472B6"},
    "blueprint":  {"bg1": "#091529", "bg2": "#132D52", "accent": "#FFDA4D", "secondary": "#38BDF8", "highlight": "#2DD4BF", "coral": "#FB7185"},
    "chronicle":  {"bg1": "#1C1210", "bg2": "#36221B", "accent": "#F5C451", "secondary": "#38BDF8", "highlight": "#FDBA74", "coral": "#FB7185"},
    "studio":     {"bg1": "#160D26", "bg2": "#2D1A4D", "accent": "#FFDA4D", "secondary": "#F472B6", "highlight": "#38BDF8", "coral": "#FB923C"},
    "stadium":    {"bg1": "#071B2C", "bg2": "#0F3859", "accent": "#FFDA4D", "secondary": "#34D399", "highlight": "#38BDF8", "coral": "#FB7185"},
    "marquee":    {"bg1": "#16102B", "bg2": "#2F1B4A", "accent": "#FFDA4D", "secondary": "#FB923C", "highlight": "#38BDF8", "coral": "#F472B6"},
}

NOTE_FREQ = {
    "C2": 65.41, "D2": 73.42, "E2": 82.41, "F2": 87.31, "G2": 98.00, "A2": 110.00, "B2": 123.47,
    "C3": 130.81, "D3": 146.83, "Eb3": 155.56, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "Bb3": 233.08, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "Eb4": 311.13, "E4": 329.63, "F4": 349.23, "F#4": 369.99, "G4": 392.00, "A4": 440.00, "Bb4": 466.16, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "Eb5": 622.25, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00, "Bb5": 932.33, "B5": 987.77,
    "C6": 1046.50, "D6": 1174.66, "E6": 1318.51, "G6": 1567.98, "A6": 1760.00,
}

KEY_SEMITONE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": -3, "Bb": -2}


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
    s = strip_markup(text).replace("\n", "")
    s = re.sub(r"(\d+\.\d+)日", r"\1にち", s)
    s = re.sub(r"(\d+(?:\.\d+)?)[〜～](\d+(?:\.\d+)?)", r"\1から\2", s)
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


# ==================== 7 DISTINCT PROCEDURAL BGM ENGINES & SFX ====================
def synth_rhodes_note(freq: float, dur: float, amp: float = 0.14) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.012, 1.0) * np.exp(-t * 3.0)
    tone = (
        np.sin(2 * np.pi * freq * t)
        + 0.28 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 6.0)
        + 0.10 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 10.0)
    )
    return (tone * env * amp).astype(np.float32)


def synth_pluck_note(freq: float, dur: float, amp: float = 0.12) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 12.0)
    tone = (
        np.sin(2 * np.pi * freq * t)
        + 0.40 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 16.0)
        + 0.16 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 22.0)
    )
    return (tone * env * amp).astype(np.float32)


def synth_pad_note(freq: float, dur: float, amp: float = 0.065) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.35, 1.0) * np.minimum(np.maximum((dur - t) / 0.45, 0.0), 1.0)
    tone = (
        0.7 * np.sin(2 * np.pi * freq * t)
        + 0.3 * np.sin(2 * np.pi * freq * 1.003 * t)
        + 0.18 * np.sin(2 * np.pi * freq * 2.0 * t)
    )
    return (tone * env * amp).astype(np.float32)


def synth_marimba_note(freq: float, dur: float = 0.24, amp: float = 0.12) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 15.0)
    tone = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * 26.0)
    return (tone * env * amp).astype(np.float32)


def synth_bell_note(freq: float, dur: float = 0.65, amp: float = 0.09) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.005, 1.0) * np.exp(-t * 4.5)
    tone = np.sin(2 * np.pi * freq * t) + 0.32 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 9.0)
    return (tone * env * amp).astype(np.float32)


def synth_bass_note(freq: float, dur: float, amp: float = 0.15) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(t / 0.015, 1.0) * np.exp(-t * 3.8)
    tone = 0.85 * np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 2.0 * t)
    return (tone * env * amp).astype(np.float32)


def synth_kick(dur: float = 0.14, amp: float = 0.20) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    freq = 125.0 * np.exp(-t * 28.0) + 46.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 24.0)
    return (np.sin(phase) * env * amp).astype(np.float32)


def synth_bgm(total_sec: float, key: str = "C", style: str = "nature") -> np.ndarray:
    """7 distinct copyright-free edutainment stereo BGM styles so consecutive videos sound fresh."""
    semi = KEY_SEMITONE.get(key, 0)
    n_total = int(math.ceil(total_sec * SR))
    out = np.zeros((n_total, 2), dtype=np.float32)

    style_cfg = {
        "expedition": {
            "bpm": 116.0,
            "chords": [
                ("D3", ["D4", "A4", "F4"], ["D5", "F5", "A5", "G5", "F5", "E5", "D5", "A4"]),
                ("Bb3", ["Bb3", "F4", "D4"], ["D5", "F5", "Bb5", "A5", "G5", "F5", "D5", "F5"]),
                ("C3", ["C4", "G4", "E4"], ["E5", "G5", "C6", "B5", "A5", "G5", "E5", "G5"]),
                ("A3", ["A3", "E4", "C4"], ["E5", "A5", "G5", "E5", "C5", "E5", "A4", "C5"]),
            ],
            "lead": "pluck", "chord": "rhodes", "kick": [0, 4], "arp_steps": (0, 2, 3, 5, 6, 7),
        },
        "lab": {
            "bpm": 118.0,
            "chords": [
                ("C3", ["C4", "G4", "D4"], ["G5", "C5", "D5", "G5", "E5", "C5", "D5", "E5"]),
                ("A3", ["A3", "E4", "B4"], ["E5", "A5", "B5", "E5", "C5", "A4", "B4", "E5"]),
                ("F3", ["F3", "C4", "A4"], ["A5", "F5", "G5", "C5", "A5", "G5", "F5", "C5"]),
                ("G3", ["G3", "D4", "A4"], ["B5", "G5", "A5", "D5", "G5", "F5", "D5", "B4"]),
            ],
            "lead": "pluck", "chord": "pad", "kick": [0, 3, 4], "arp_steps": (0, 1, 3, 4, 6, 7),
        },
        "cosmos": {
            "bpm": 96.0,
            "chords": [
                ("A3", ["A3", "E4", "C5", "G4"], ["E5", "A5", "B5", "C6", "G5", "E5", "B4", "E5"]),
                ("F3", ["F3", "C4", "A4", "E4"], ["C5", "F5", "A5", "G5", "E5", "C5", "A4", "C5"]),
                ("C3", ["C4", "G4", "E5", "B4"], ["G5", "C6", "B5", "G5", "E5", "G5", "C5", "E5"]),
                ("G3", ["G3", "D4", "B4", "A4"], ["D5", "G5", "A5", "B5", "G5", "D5", "B4", "D5"]),
            ],
            "lead": "bell", "chord": "pad", "kick": [], "arp_steps": (0, 2, 4, 6),
        },
        "nature": {
            "bpm": 110.0,
            "chords": [
                ("C3", ["C4", "E4", "G4", "B4"], ["E5", "G5", "B5", "G5", "E5", "D5", "C5", "G5"]),
                ("A3", ["A3", "C4", "E4", "G4"], ["E5", "A5", "G5", "E5", "C5", "E5", "G5", "E5"]),
                ("F3", ["F3", "A3", "C4", "E4"], ["A5", "C5", "E5", "G5", "F5", "E5", "C5", "A4"]),
                ("G3", ["G3", "B3", "D4", "E4"], ["B5", "G5", "D5", "E5", "D5", "B4", "G4", "D5"]),
            ],
            "lead": "marimba", "chord": "rhodes", "kick": [], "arp_steps": (0, 2, 3, 5, 6),
        },
        "salon": {
            "bpm": 104.0,
            "chords": [
                ("F3", ["F3", "A3", "C4", "E4"], ["A5", "G5", "E5", "C5", "F5", "E5", "C5", "A4"]),
                ("G3", ["G3", "B3", "D4", "F4"], ["B5", "A5", "G5", "D5", "F5", "D5", "B4", "G4"]),
                ("E3", ["E3", "G3", "B3", "D4"], ["G5", "B5", "E5", "D5", "B4", "E5", "G5", "B4"]),
                ("A3", ["A3", "C4", "E4", "G4"], ["C6", "A5", "G5", "E5", "A5", "G5", "E5", "C5"]),
            ],
            "lead": "rhodes", "chord": "rhodes", "kick": [], "arp_steps": (0, 2, 4, 5, 7),
        },
        "stadium": {
            "bpm": 124.0,
            "chords": [
                ("C3", ["C4", "G4", "C5"], ["C5", "E5", "G5", "C6", "G5", "E5", "G5", "C6"]),
                ("G3", ["G3", "D4", "B4"], ["B5", "G5", "D5", "G5", "B5", "A5", "G5", "D5"]),
                ("A3", ["A3", "E4", "C5"], ["A5", "E5", "C5", "E5", "A5", "G5", "E5", "C5"]),
                ("F3", ["F3", "C4", "A4"], ["F5", "A5", "C6", "A5", "G5", "F5", "E5", "G5"]),
            ],
            "lead": "pluck", "chord": "rhodes", "kick": [0, 2, 4, 6], "arp_steps": (0, 2, 4, 6, 7),
        },
        "pop": {
            "bpm": 120.0,
            "chords": [
                ("F3", ["F3", "A3", "C4", "E4"], ["C5", "E5", "A5", "G5", "E5", "C5", "D5", "E5"]),
                ("G3", ["G3", "B3", "D4", "E4"], ["D5", "G5", "B5", "A5", "G5", "E5", "D5", "B4"]),
                ("E3", ["E3", "G3", "B3", "D4"], ["B4", "E5", "G5", "B5", "G5", "E5", "D5", "B4"]),
                ("A3", ["A3", "C4", "E4", "G4"], ["E5", "G5", "C6", "B5", "A5", "G5", "E5", "G5"]),
            ],
            "lead": "marimba", "chord": "rhodes", "kick": [0, 4, 6], "arp_steps": (0, 1, 3, 5, 6),
        },
    }
    cfg = style_cfg.get(style, style_cfg["nature"])
    bpm = cfg["bpm"]
    beat = 60.0 / bpm
    bar = beat * 4.0
    chords = cfg["chords"]
    rng = np.random.default_rng(42 + abs(semi) + sum(ord(c) for c in style))
    num_bars = int(math.ceil(total_sec / bar)) + 1
    kick_sig = synth_kick(0.13, 0.14)

    for b_idx in range(num_bars):
        bass_n, chord_ns, arp_ns = chords[b_idx % len(chords)]
        bar_start = b_idx * bar

        # Bass line
        bass_hits = [(0.0, 1.8), (2.5, 1.4)] if style != "cosmos" else [(0.0, 3.6)]
        for offset_beats, dur_beats in bass_hits:
            s = int((bar_start + offset_beats * beat) * SR)
            if s < n_total:
                sig = synth_bass_note(transpose(NOTE_FREQ[bass_n], semi), dur_beats * beat, 0.13)
                e = min(n_total, s + len(sig))
                out[s:e, 0] += sig[: e - s]
                out[s:e, 1] += sig[: e - s]

        # Chords (pad or Rhodes)
        if cfg["chord"] == "pad":
            s = int(bar_start * SR)
            if s < n_total:
                for ci, cn in enumerate(chord_ns):
                    sig = synth_pad_note(transpose(NOTE_FREQ[cn], semi), bar * 0.98, 0.048)
                    e = min(n_total, s + len(sig))
                    pan_l = 0.68 if ci % 2 == 0 else 0.32
                    out[s:e, 0] += sig[: e - s] * pan_l
                    out[s:e, 1] += sig[: e - s] * (1.0 - pan_l)
        else:
            for offset_beats, dur_beats, amp in [(0.0, 2.4, 0.058), (2.5, 1.3, 0.042)]:
                s = int((bar_start + offset_beats * beat) * SR)
                if s < n_total:
                    for ci, cn in enumerate(chord_ns):
                        sig = synth_rhodes_note(transpose(NOTE_FREQ[cn], semi), dur_beats * beat, amp)
                        e = min(n_total, s + len(sig))
                        pan_l = 0.65 if ci % 2 == 0 else 0.35
                        out[s:e, 0] += sig[: e - s] * pan_l
                        out[s:e, 1] += sig[: e - s] * (1.0 - pan_l)

        # Lead / Arpeggio
        for step in cfg["arp_steps"]:
            s = int((bar_start + step * 0.5 * beat) * SR)
            if s < n_total:
                note = arp_ns[step % len(arp_ns)]
                freq = transpose(NOTE_FREQ[note], semi)
                if cfg["lead"] == "bell":
                    sig = synth_bell_note(freq, 0.55, 0.055)
                elif cfg["lead"] == "pluck":
                    sig = synth_pluck_note(freq, 0.24, 0.062)
                elif cfg["lead"] == "rhodes":
                    sig = synth_rhodes_note(freq, 0.32, 0.055)
                else:
                    sig = synth_marimba_note(freq, 0.22, 0.060)
                e = min(n_total, s + len(sig))
                pan_l = 0.35 if step % 2 == 0 else 0.65
                out[s:e, 0] += sig[: e - s] * pan_l
                out[s:e, 1] += sig[: e - s] * (1.0 - pan_l)

        # Light kick
        for kstep in cfg["kick"]:
            s = int((bar_start + kstep * 0.5 * beat) * SR)
            if s < n_total:
                e = min(n_total, s + len(kick_sig))
                out[s:e, 0] += kick_sig[: e - s]
                out[s:e, 1] += kick_sig[: e - s]

        # Subtle hi-hat / shaker
        if style != "cosmos":
            for step in range(8):
                s = int((bar_start + step * 0.5 * beat) * SR)
                n_sh = int(SR * 0.028)
                if s < n_total:
                    t = np.arange(n_sh, dtype=np.float32) / SR
                    noise = rng.standard_normal(n_sh).astype(np.float32)
                    hp = np.diff(noise, prepend=0.0)
                    amp = 0.014 if step % 2 == 1 else 0.006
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
    """Crisp stereo UI & motion sound effects at 48kHz."""
    if kind == "whoosh":
        dur = 0.22
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        rng = np.random.default_rng(7)
        noise = rng.standard_normal(n).astype(np.float32)
        soft = np.convolve(noise, np.ones(18, dtype=np.float32) / 18.0, mode="same")
        sig = soft * (np.sin(np.pi * t / dur) ** 1.6) * 0.19
        return np.stack([sig, sig], axis=1)

    if kind == "pop":
        dur = 0.14
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        freq = 440.0 + 520.0 * (t / dur)
        phase = 2 * np.pi * np.cumsum(freq) / SR
        sig = np.sin(phase) * np.minimum(t / 0.004, 1.0) * np.exp(-t * 28.0) * 0.16
        return np.stack([sig, sig], axis=1)

    if kind == "ping":
        # Crisp radar/map pin drop chime
        dur = 0.45
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 8.5)
        sig = (np.sin(2 * np.pi * 1174.66 * t) + 0.35 * np.sin(2 * np.pi * 2349.32 * t)) * env * 0.14
        return np.stack([sig, sig], axis=1)

    if kind == "click":
        # Soft visual beat advance tick
        dur = 0.07
        n = int(SR * dur)
        t = np.arange(n, dtype=np.float32) / SR
        sig = np.sin(2 * np.pi * 920.0 * t) * np.exp(-t * 58.0) * 0.11
        return np.stack([sig, sig], axis=1)

    if kind == "sparkle":
        dur = 0.85
        n = int(SR * dur)
        out = np.zeros((n, 2), dtype=np.float32)
        freqs = [1046.5, 1318.5, 1568.0, 1975.5, 2093.0]
        for i, f in enumerate(freqs):
            s = int(i * 0.062 * SR)
            m = n - s
            t = np.arange(m, dtype=np.float32) / SR
            env = np.minimum(t / 0.005, 1.0) * np.exp(-t * 5.2)
            tone = np.sin(2 * np.pi * f * t) * env * 0.13
            pan = 0.35 + (i % 2) * 0.3
            out[s:, 0] += tone * pan
            out[s:, 1] += tone * (1.0 - pan)
        return out

    return np.zeros((1, 2), dtype=np.float32)


# ==================== CACHED TTS SYNTHESIS ====================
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


def wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(SR)


async def generate_all_tts_lines(line_jobs: list, voice: str, rate: str) -> None:
    sem = asyncio.Semaphore(6)
    tasks = [
        synthesize_line_tts(job["tts"], voice, rate, job["mp3"], sem)
        for job in line_jobs
        if not job.get("cached")
    ]
    if tasks:
        await asyncio.gather(*tasks)


def format_vtt_time(sec: float) -> str:
    sec = max(0.0, sec)
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60.0
    return f"{h:02d}:{m:02d}:{s:06.3f}"


def _run_tts(coro):
    """edge-tts resolves names with aiodns, which needs a SelectorEventLoop on Windows
    (the default Proactor loop fails with "aiodns needs a SelectorEventLoop on Windows")."""
    if sys.platform == "win32":
        return asyncio.run(coro, loop_factory=asyncio.SelectorEventLoop)
    return asyncio.run(coro)


def _launch_browser(p):
    """Headless browser for rendering. TRIVIA_BROWSER_CHANNEL=msedge uses the installed Microsoft Edge
    (for machines where Playwright's bundled Chromium is missing or a different version)."""
    channel = os.environ.get("TRIVIA_BROWSER_CHANNEL")
    return p.chromium.launch(channel=channel) if channel else p.chromium.launch()


# ==================== SPEC OVERLAY LOADER ====================
def load_merged_entries() -> list:
    entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    by_id = {e["id"]: e for e in entries}

    if SPECS_DIR.exists():
        for spec_file in sorted(SPECS_DIR.glob("*.json")):
            overlay = json.loads(spec_file.read_text(encoding="utf-8"))
            items = overlay.items() if isinstance(overlay, dict) else [(x["id"], x) for x in overlay]
            for qid, patch in items:
                if qid not in by_id:
                    continue
                target = by_id[qid]
                for k in ("v2", "skin", "bgmStyle", "bgmKey", "voice", "rate", "theme", "posterVisual"):
                    if k in patch:
                        if k == "theme" and isinstance(patch[k], dict):
                            merged_th = dict(target.get("theme", {}))
                            merged_th.update(patch[k])
                            target["theme"] = merged_th
                        else:
                            target[k] = patch[k]
                if "intro" in patch and isinstance(patch["intro"], dict):
                    target["intro"].update(patch["intro"])
                if "insights" in patch and isinstance(patch["insights"], list):
                    for idx, ins_patch in enumerate(patch["insights"]):
                        if idx < len(target["insights"]) and isinstance(ins_patch, dict):
                            target["insights"][idx].update(ins_patch)
                if "outro" in patch and isinstance(patch["outro"], dict):
                    target["outro"].update(patch["outro"])
    return entries


# ==================== BUILD SINGLE VIDEO ====================
def build_video(
    entry: dict,
    question: dict,
    q_images: dict,
    ad_assets: dict,
    preview_dir: Path | None = None,
    scale: float = 1.0,
    anim_fps: int = 15,
    crf: int = 26,
    ffmpeg_threads: int = 1,
    page=None,
    cdp=None,
) -> float:
    qid = entry["id"]
    raw_cat = question["category"]
    cat_label = CATEGORY_DISPLAY.get(raw_cat, raw_cat)
    skin = entry.get("skin") or CATEGORY_SKIN.get(raw_cat, "blueprint")
    bgm_style = entry.get("bgmStyle") or CATEGORY_BGM.get(raw_cat, "nature")
    bgm_key = entry.get("bgmKey", "C")

    # Balanced dual-voice selection if not explicitly overridden by v2 spec
    voice = entry.get("voice") or DEFAULT_VOICE
    rate = entry.get("rate", DEFAULT_RATE)
    theme = dict(SKIN_DEFAULT_THEME.get(skin, SKIN_DEFAULT_THEME["blueprint"]))
    if isinstance(entry.get("theme"), dict):
        theme.update({k: v for k, v in entry["theme"].items() if v})

    emoji_svg = load_emoji_svg(qid, entry, q_images)
    print(f"\n=== Building v2 video: {qid} ({cat_label} | skin={skin} | bgm={bgm_style} | voice={voice}) ===", flush=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    TTS_CACHE_DIR.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix=f"trivia_vid_{qid}_") as tmp_str:
        tmp = Path(tmp_str)

        # 1) Collect all spoken lines with local disk cache lookup
        line_jobs = []

        def add_lines(scene_key: str, lines: list):
            idxs = []
            for item in lines:
                idx = len(line_jobs)
                raw_tts = item.get("tts") or strip_markup(item["text"])
                norm = normalize_japanese_tts(raw_tts)
                h = hashlib.sha256(f"{voice}|{rate}|{norm}".encode("utf-8")).hexdigest()[:20]
                cached_wav = TTS_CACHE_DIR / f"{h}.wav"
                is_cached = cached_wav.exists() and cached_wav.stat().st_size > 1000
                line_jobs.append({
                    "idx": idx,
                    "scene_key": scene_key,
                    "text": item["text"],
                    "tts": norm,
                    "mp3": tmp / f"line_{idx:02d}.mp3",
                    "wav": cached_wav,
                    "cached": is_cached,
                })
                idxs.append(idx)
            return idxs

        intro_idxs = add_lines("intro", entry["intro"]["lines"])
        insight_idxs = [add_lines(f"insight_{i}", ins["lines"]) for i, ins in enumerate(entry["insights"])]
        outro_idxs = add_lines("outro", entry["outro"]["lines"])

        # 2) Synthesize uncached narration lines concurrently
        uncached_n = sum(1 for j in line_jobs if not j["cached"])
        print(f"  [1/4] Narration lines: {len(line_jobs)} total ({uncached_n} synth, {len(line_jobs) - uncached_n} cached)", flush=True)
        if uncached_n > 0:
            try:
                asyncio.get_running_loop()
                loop_running = True
            except RuntimeError:
                loop_running = False
            if loop_running:
                from concurrent.futures import ThreadPoolExecutor
                with ThreadPoolExecutor(max_workers=1) as tex:
                    tex.submit(_run_tts, generate_all_tts_lines(line_jobs, voice, rate)).result()
            else:
                _run_tts(generate_all_tts_lines(line_jobs, voice, rate))
            for job in line_jobs:
                if not job["cached"]:
                    tmp_wav = tmp / f"line_{job['idx']:02d}.wav"
                    job["dur"] = mp3_to_trimmed_wav(job["mp3"], tmp_wav)
                    shutil.copy2(tmp_wav, job["wav"])
        for job in line_jobs:
            if "dur" not in job:
                job["dur"] = wav_duration(job["wav"])

        # 3) Construct deterministic timeline WITH exact per-line beat timings!
        scenes = []
        captions = []
        voice_events = []
        sfx_events = []
        cursor = 0.0

        def schedule_lines(idxs: list, lead_pad: float = 0.16, inter_gap: float = 0.16, tail_pad: float = 0.24, beat_sfx: bool = False):
            nonlocal cursor
            line_timings = []
            cursor += lead_pad
            for k, idx in enumerate(idxs):
                job = line_jobs[idx]
                st = cursor
                en = cursor + job["dur"]
                voice_events.append({"start": st, "end": en, "wav": job["wav"]})
                captions.append({"start": st, "end": en, "text": job["text"]})
                line_timings.append({"start": round(st, 3), "end": round(en, 3)})
                if beat_sfx and k > 0:
                    sfx_events.append((max(0.0, st - 0.04), "click"))
                cursor = en + (inter_gap if k < len(idxs) - 1 else 0.0)
            cursor += tail_pad
            return line_timings

        # Act 1: INTRO
        sc_start = cursor
        is_intro_map = isinstance(entry["intro"].get("visual"), dict) and entry["intro"]["visual"].get("kind") == "map"
        sfx_events.append((0.03, "whoosh"))
        sfx_events.append((0.18, "ping" if is_intro_map else "pop"))
        intro_timings = schedule_lines(intro_idxs, lead_pad=0.16, inter_gap=0.15, tail_pad=0.26)
        scenes.append({
            "type": "intro",
            "hudLabel": "解説",
            "transition": "zoom",
            "start": sc_start,
            "end": cursor,
            "lineTimings": intro_timings,
        })

        # Acts 2-4: BACKGROUND KNOWLEDGE INSIGHTS (with exact beat timings!)
        n_ins = len(entry["insights"])
        for i, idxs in enumerate(insight_idxs):
            sc_start = cursor
            vis = entry["insights"][i].get("visual")
            is_map = isinstance(vis, dict) and vis.get("kind") == "map"
            sfx_events.append((sc_start + 0.02, "whoosh"))
            sfx_events.append((sc_start + 0.14, "ping" if is_map else "pop"))
            ltimings = schedule_lines(idxs, lead_pad=0.15, inter_gap=0.16, tail_pad=0.24, beat_sfx=True)
            scenes.append({
                "type": "insight",
                "insightIndex": i,
                "hudLabel": f"深掘り {i + 1}/{n_ins}",
                "transition": "slide" if i % 2 == 0 else "rise",
                "start": sc_start,
                "end": cursor,
                "lineTimings": ltimings,
            })

        # Act 5: OUTRO
        sc_start = cursor
        sfx_events.append((sc_start + 0.04, "sparkle"))
        outro_timings = schedule_lines(outro_idxs, lead_pad=0.16, inter_gap=0.14, tail_pad=0.40)
        scenes.append({
            "type": "outro",
            "hudLabel": "まとめ",
            "transition": "zoom",
            "start": sc_start,
            "end": cursor,
            "lineTimings": outro_timings,
        })

        # Act 6: SILENT HISATORNOTEBOOK AD END-CARD
        ad_start = cursor
        sfx_events.append((ad_start + 0.04, "whoosh"))
        sfx_events.append((ad_start + 0.16, "sparkle"))
        cursor += AD_DURATION_SEC
        scenes.append({
            "type": "ad",
            "hudLabel": "PR",
            "start": ad_start,
            "end": cursor,
            "lineTimings": [],
        })

        total_dur = round(cursor, 3)
        total_frames = int(math.ceil(total_dur * FPS))
        step_frames = max(1, int(round(FPS / float(anim_fps))))
        print(
            f"  [2/4] Mixing soundtrack (dur={total_dur:.1f}s, {total_frames}f @ {FPS}fps / {anim_fps}Hz motion)...",
            flush=True,
        )

        # 4) Mix BGM + ducking + Voice + SFX
        n_samples = int(math.ceil(total_dur * SR)) + SR // 4
        bgm = synth_bgm(n_samples / float(SR), key=bgm_key, style=bgm_style)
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

        # 5) Write WebVTT subtitles
        vtt_path = OUT_DIR / f"{qid}.vtt"
        vtt_lines = ["WEBVTT", ""]
        for ci, cap in enumerate(captions, 1):
            vtt_lines.append(str(ci))
            vtt_lines.append(f"{format_vtt_time(cap['start'])} --> {format_vtt_time(cap['end'])}")
            vtt_lines.append(strip_markup(cap["text"]))
            vtt_lines.append("")
        vtt_path.write_text("\n".join(vtt_lines), encoding="utf-8")

        # 6) Render poster + vertical frames via headless Chromium -> ffmpeg
        spec = {
            "id": qid,
            "title": entry["title"],
            "posterHeadline": entry.get("posterHeadline", entry["title"]),
            "posterSub": entry.get("posterSub", entry["summary"]),
            "posterVisual": entry.get("posterVisual"),
            "summary": entry["summary"],
            "topics": entry.get("topics", []),
            "categoryLabel": cat_label,
            "skin": skin,
            "theme": theme,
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

        print(f"  [3/4] Rendering poster & {total_frames} frames ({out_w}x{out_h} @ {FPS}fps)...", flush=True)

        def _render_with_page(pg, cdp_sess):
            pg.evaluate("(spec) => window.initVideo(spec)", spec)

            # Capture crisp cover poster
            pg.evaluate("() => window.renderPoster()")
            poster_res = cdp_sess.send("Page.captureScreenshot", {"format": "jpeg", "quality": 86})
            poster_path.write_bytes(base64.b64decode(poster_res["data"]))

            # Optional multi-beat QA preview frames
            if preview_dir:
                preview_dir.mkdir(parents=True, exist_ok=True)
                shutil.copy2(poster_path, preview_dir / f"{qid}_00_poster.jpg")
                for si, sc in enumerate(scenes, 1):
                    lts = sc.get("lineTimings") or []
                    if sc["type"] == "insight" and len(lts) >= 2:
                        for bi, lt_obj in enumerate(lts[:2]):
                            sample_t = lt_obj["start"] + (lt_obj["end"] - lt_obj["start"]) * 0.65
                            pg.evaluate("(t) => window.renderFrame(t)", sample_t)
                            r = cdp_sess.send("Page.captureScreenshot", {"format": "jpeg", "quality": 88})
                            (preview_dir / f"{qid}_{si:02d}_{sc['type']}_b{bi}.jpg").write_bytes(base64.b64decode(r["data"]))
                    else:
                        mid_t = sc["start"] + (sc["end"] - sc["start"]) * 0.68
                        pg.evaluate("(t) => window.renderFrame(t)", mid_t)
                        r = cdp_sess.send("Page.captureScreenshot", {"format": "jpeg", "quality": 88})
                        (preview_dir / f"{qid}_{si:02d}_{sc['type']}.jpg").write_bytes(base64.b64decode(r["data"]))

            # Stream frames into ffmpeg (SNS-compatible H.264 Main L4.0 + AAC 128k 48kHz stereo)
            ff_cmd = [
                "ffmpeg", "-y", "-v", "error",
                "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(FPS), "-i", "pipe:0",
                "-i", str(audio_wav),
                "-c:v", "libx264", "-profile:v", "main", "-level", "4.0",
                "-pix_fmt", "yuv420p", "-crf", str(crf), "-preset", "veryfast",
                "-threads", str(ffmpeg_threads),
                "-r", str(FPS),
                "-c:a", "aac", "-b:a", "112k", "-ar", str(SR), "-ac", "2",
                "-movflags", "+faststart",
                "-shortest",
                str(mp4_tmp_path),
            ]
            proc = subprocess.Popen(ff_cmd, stdin=subprocess.PIPE)
            assert proc.stdin is not None
            try:
                last_frame_bytes = None
                captured = 0
                ad_cache = _AD_ENDCARD_CACHE.setdefault((scale, step_frames), {})
                for fi in range(total_frames):
                    t_sec = fi / float(FPS)
                    if t_sec >= ad_start:
                        ad_fi = (int(round((t_sec - ad_start) * FPS)) // step_frames) * step_frames
                        cached_bytes = ad_cache.get(ad_fi)
                        if cached_bytes is not None:
                            last_frame_bytes = cached_bytes
                        else:
                            changed = pg.evaluate("(t) => window.renderFrame(t)", t_sec)
                            if changed is not False or last_frame_bytes is None:
                                res = cdp_sess.send(
                                    "Page.captureScreenshot",
                                    {"format": "jpeg", "quality": 84, "optimizeForSpeed": True},
                                )
                                last_frame_bytes = base64.b64decode(res["data"])
                                captured += 1
                            ad_cache[ad_fi] = last_frame_bytes
                    else:
                        # Capture on anim_fps cadence (plus exact scene start frames)
                        should_eval = (fi % step_frames == 0) or last_frame_bytes is None
                        if should_eval:
                            changed = pg.evaluate("(t) => window.renderFrame(t)", t_sec)
                            if changed is not False or last_frame_bytes is None:
                                res = cdp_sess.send(
                                    "Page.captureScreenshot",
                                    {"format": "jpeg", "quality": 84, "optimizeForSpeed": True},
                                )
                                last_frame_bytes = base64.b64decode(res["data"])
                                captured += 1
                    proc.stdin.write(last_frame_bytes)
                    if (fi + 1) % 600 == 0 or fi + 1 == total_frames:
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
                browser = _launch_browser(p)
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


def _worker_build_batch(args_tuple):
    batch, q_images, ad_assets, preview_dir_str, scale, anim_fps, crf, ff_threads = args_tuple
    pdir = Path(preview_dir_str) if preview_dir_str else None
    results = []
    with sync_playwright() as p:
        browser = _launch_browser(p)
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
                    anim_fps=anim_fps,
                    crf=crf,
                    ffmpeg_threads=ff_threads,
                    page=page,
                    cdp=cdp,
                )
                results.append((entry["id"], dur))
        finally:
            browser.close()
    return results


def main() -> None:
    from concurrent.futures import ProcessPoolExecutor

    parser = argparse.ArgumentParser(description="Generate Trivia Lab v2 explainer videos (SNS-ready 9:16 HD @ 30fps)")
    parser.add_argument("--id", help="Generate specific question ID(s), comma-separated")
    parser.add_argument("--preview-frames", help="Optional directory to save multi-beat QA scene screenshots")
    parser.add_argument("--skip-existing", action="store_true", help="Skip IDs that already have .mp4, .jpg, and .vtt")
    parser.add_argument("--only-v2", action="store_true", help="Only build videos upgraded with v2 visuals")
    parser.add_argument("--fhd", action="store_true", help="Render at 1080x1920 Full HD instead of 720x1280 HD")
    parser.add_argument("--anim-fps", type=int, default=10, help="Internal animation cadence (default: 10Hz on 30fps MP4)")
    parser.add_argument("--crf", type=int, default=27, help="x264 CRF quality (default: 27)")
    parser.add_argument("--workers", type=int, default=2, help="Parallel worker processes (default: 2)")
    parser.add_argument("--limit", type=int, default=0, help="Optional max number of videos to build in this run (0 = all)")
    args = parser.parse_args()

    scale = 1.5 if args.fhd else 1.0
    questions = json.loads(QUESTIONS_PATH.read_text(encoding="utf-8"))
    q_by_id = {q["id"]: q for q in questions}
    q_images = json.loads(QUESTION_IMAGES_PATH.read_text(encoding="utf-8")) if QUESTION_IMAGES_PATH.exists() else {}
    ad_assets = load_ad_assets()
    entries = load_merged_entries()

    if args.id:
        want = {x.strip() for x in args.id.split(",") if x.strip()}
        targets = [e for e in entries if e["id"] in want]
    else:
        targets = list(entries)

    if args.only_v2:
        targets = [e for e in targets if e.get("v2")]

    # Do not rebuild the MP4s that were removed because the site embeds the YouTube upload (unless asked by --id)
    youtube_map = json.loads(YOUTUBE_MAP_PATH.read_text(encoding="utf-8")) if YOUTUBE_MAP_PATH.exists() else {}
    if youtube_map and not args.id:
        before = len(targets)
        targets = [e for e in targets if e["id"] not in youtube_map]
        if before != len(targets):
            print(f"Skipping {before - len(targets)} video(s) embedded from YouTube (materials/explainer-youtube.json).")

    if not targets:
        sys.exit(f"Error: no video script matched (id={args.id!r}, only_v2={args.only_v2})")

    for entry in targets:
        if entry["id"] not in q_by_id:
            sys.exit(f"Error: question id={entry['id']!r} not found in materials/questions.json")

    if args.skip_existing:
        filtered = []
        for e in targets:
            qid = e["id"]
            if (OUT_DIR / f"{qid}.mp4").exists() and (OUT_DIR / f"{qid}.jpg").exists() and (OUT_DIR / f"{qid}.vtt").exists():
                print(f"Skipping existing video: {qid}")
            else:
                filtered.append(e)
        targets = filtered
        if not targets:
            print("All target videos already exist.")
            return

    if args.limit and args.limit > 0:
        targets = targets[: args.limit]
        print(f"Batch limit active: building next {len(targets)} video(s).")

    durations = {}
    workers = max(1, min(args.workers, len(targets)))
    ff_threads = 1 if workers >= 2 else 2

    if workers == 1:
        res = _worker_build_batch(
            ([(e, q_by_id[e["id"]]) for e in targets], q_images, ad_assets, args.preview_frames, scale, args.anim_fps, args.crf, ff_threads)
        )
        for qid, dur in res:
            durations[qid] = dur
    else:
        buckets = [[] for _ in range(workers)]
        for idx, e in enumerate(targets):
            buckets[idx % workers].append((e, q_by_id[e["id"]]))
        jobs = [
            (b, q_images, ad_assets, args.preview_frames, scale, args.anim_fps, args.crf, ff_threads)
            for b in buckets if b
        ]
        with ProcessPoolExecutor(max_workers=len(jobs)) as ex:
            for batch_res in ex.map(_worker_build_batch, jobs):
                for qid, dur in batch_res:
                    durations[qid] = dur

    # Update recorded durations in materials/explainer-videos.json
    if durations:
        raw_entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
        changed = False
        for e in raw_entries:
            if e["id"] in durations:
                new_d = int(round(durations[e["id"]]))
                if e.get("duration") != new_d:
                    e["duration"] = new_d
                    changed = True
        if changed:
            SCRIPTS_PATH.write_text(json.dumps(raw_entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"\nFinished building {len(durations)} video(s).")


if __name__ == "__main__":
    main()
