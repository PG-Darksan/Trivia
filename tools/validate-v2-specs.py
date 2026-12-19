#!/usr/bin/env python3
"""
Validate all v2 visual specs (materials/video-specs/*.json) and bespoke SVG scenes (tools/scenes/*.js)
against materials/explainer-videos.json and materials/questions.json.
"""
import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_PATH = ROOT / "materials" / "explainer-videos.json"
QUESTIONS_PATH = ROOT / "materials" / "questions.json"
SPECS_DIR = ROOT / "materials" / "video-specs"
SCENES_DIR = ROOT / "tools" / "scenes"
ICON_BANK_PATH = ROOT / "tools" / "engines" / "icon-bank.js"

VALID_KINDS = {
    "map", "layers", "mechanism", "wave", "orbit", "clock_diff",
    "scale_chart", "anatomy", "etymology", "before_after",
    "network", "storyboard", "scoreboard", "versus", "hero", "custom",
}
VALID_SKINS = {"atlas", "naturalist", "cosmos", "blueprint", "chronicle", "studio", "stadium", "marquee"}
VALID_BGMS = {"expedition", "lab", "cosmos", "nature", "salon", "stadium", "pop"}


def load_registered_scenes() -> set[str]:
    names = set()
    for f in sorted(SCENES_DIR.glob("*.js")):
        txt = f.read_text(encoding="utf-8")
        for m in re.finditer(r"registerScene\s*\(\s*['\"]([^'\"]+)['\"]", txt):
            names.add(m.group(1))
    return names


def load_valid_icons() -> set[str]:
    txt = ICON_BANK_PATH.read_text(encoding="utf-8")
    return set(re.findall(r"^\s{4}([a-z_]+)\s*:\s*\(", txt, flags=re.M))


def check_js_syntax() -> list[str]:
    errs = []
    for folder in (ROOT / "tools" / "engines", SCENES_DIR):
        for f in sorted(folder.glob("*.js")):
            res = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
            if res.returncode != 0:
                errs.append(f"JS syntax error in {f.relative_to(ROOT)}: {res.stderr.strip()}")
    return errs


def validate_visual(vis, ctx: str, reg_scenes: set[str], valid_icons: set[str], errs: list[str], warns: list[str]):
    if isinstance(vis, str):
        if vis not in reg_scenes:
            errs.append(f"{ctx}: unregistered bespoke scene {vis!r}")
        return f"custom:{vis}"
    if not isinstance(vis, dict):
        errs.append(f"{ctx}: missing or invalid visual {vis!r}")
        return "INVALID"
    kind = vis.get("kind")
    if kind not in VALID_KINDS:
        errs.append(f"{ctx}: invalid/legacy visual kind {kind!r}")
        return str(kind)
    if kind == "custom":
        name = vis.get("name")
        if name not in reg_scenes:
            errs.append(f"{ctx}: unregistered custom scene {name!r}")
    if kind == "map":
        c = vis.get("center")
        if not (isinstance(c, list) and len(c) == 2 and -180 <= c[0] <= 180 and -85 <= c[1] <= 85):
            errs.append(f"{ctx}: invalid map center {c!r}")
        for pi, p in enumerate(vis.get("pins") or []):
            lon, lat = p.get("lon"), p.get("lat")
            if lon is None or lat is None or not (-180 <= lon <= 180 and -85 <= lat <= 85):
                errs.append(f"{ctx}: invalid pin[{pi}] coords ({lon}, {lat})")
            if len(str(p.get("label", ""))) > 20:
                warns.append(f"{ctx}: long pin label {p.get('label')!r}")
    # Check icons anywhere inside dict
    def walk_icons(obj):
        if isinstance(obj, dict):
            if "icon" in obj and obj["icon"] and obj["icon"] not in valid_icons:
                warns.append(f"{ctx}: unknown icon {obj['icon']!r}")
            for v in obj.values():
                walk_icons(v)
        elif isinstance(obj, list):
            for v in obj:
                walk_icons(v)
    walk_icons(vis)
    return kind


def main():
    strict_all = "--all" in sys.argv
    errs = check_js_syntax()
    warns = []
    reg_scenes = load_registered_scenes()
    valid_icons = load_valid_icons()

    entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    qs = {q["id"]: q for q in json.loads(QUESTIONS_PATH.read_text(encoding="utf-8"))}
    all_ids = {e["id"] for e in entries}

    merged = {}
    dups = []
    for f in sorted(SPECS_DIR.glob("*.json")):
        data = json.loads(f.read_text(encoding="utf-8"))
        items = data.items() if isinstance(data, dict) else [(x["id"], x) for x in data]
        for qid, patch in items:
            if qid not in all_ids:
                errs.append(f"{f.name}: unknown question id {qid!r}")
                continue
            if qid in merged and f.name != "_showcase.json":
                dups.append((qid, f.name))
            merged[qid] = patch

    if dups:
        warns.append(f"Duplicate specs overridden: {dups[:10]}")

    kind_counts = Counter()
    map_videos = 0
    geo_no_map = []

    for qid, patch in merged.items():
        if not patch.get("v2"):
            errs.append(f"{qid}: missing v2: true")
        if patch.get("skin") and patch["skin"] not in VALID_SKINS:
            errs.append(f"{qid}: invalid skin {patch['skin']!r}")
        if patch.get("bgmStyle") and patch["bgmStyle"] not in VALID_BGMS:
            errs.append(f"{qid}: invalid bgmStyle {patch['bgmStyle']!r}")

        intro_vis = (patch.get("intro") or {}).get("visual")
        ik = validate_visual(intro_vis, f"{qid}.intro", reg_scenes, valid_icons, errs, warns)
        kind_counts[ik.split(":")[0]] += 1

        ins_list = patch.get("insights") or []
        if len(ins_list) != 3:
            errs.append(f"{qid}: expected 3 insights, got {len(ins_list)}")
        ins_kinds = []
        has_map = ik == "map"
        for idx, ins in enumerate(ins_list):
            k = validate_visual(ins.get("visual"), f"{qid}.insights[{idx}]", reg_scenes, valid_icons, errs, warns)
            ins_kinds.append(k)
            kind_counts[k.split(":")[0]] += 1
            if k == "map":
                has_map = True

        if has_map:
            map_videos += 1
        elif qs[qid]["category"] == "地理":
            geo_no_map.append(qid)

        if len(set(ins_kinds)) == 1 and not ins_kinds[0].startswith("custom:"):
            warns.append(f"{qid}: all 3 insights share identical kind {ins_kinds[0]}")

    if geo_no_map:
        errs.append(f"Geography videos missing map visual: {geo_no_map}")

    missing = sorted(all_ids - set(merged.keys()))
    print(f"Registered bespoke scenes: {len(reg_scenes)}")
    print(f"Validated v2 video specs:  {len(merged)} / {len(all_ids)} (missing: {len(missing)})")
    print(f"Videos with real maps:     {map_videos}")
    print(f"Visual kind distribution:  {dict(kind_counts.most_common())}")
    if warns:
        print(f"Warnings ({len(warns)}):")
        for w in warns[:25]:
            print("  WARN:", w)
    if errs:
        print(f"ERRORS ({len(errs)}):")
        for e in errs[:40]:
            print("  ERR:", e)
        sys.exit(1)
    if strict_all and missing:
        print(f"Missing {len(missing)} videos for --all check: {missing[:15]}")
        sys.exit(1)
    print("VALIDATION PASSED!")


if __name__ == "__main__":
    main()
