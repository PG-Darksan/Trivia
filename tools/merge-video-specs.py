#!/usr/bin/env python3
"""
Merge validated v2 visual overlays from materials/video-specs/*.json into materials/explainer-videos.json
so the canonical explainer-videos.json holds the complete self-contained v2 definitions.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_PATH = ROOT / "materials" / "explainer-videos.json"
SPECS_DIR = ROOT / "materials" / "video-specs"


def main():
    entries = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    by_id = {e["id"]: e for e in entries}

    # Load category files first, then optional _showcase.json overrides if desired (category files win over _showcase)
    spec_files = sorted(SPECS_DIR.glob("*.json"), key=lambda p: (0 if p.name.startswith("_") else 1, p.name))
    updated = set()
    for sf in spec_files:
        data = json.loads(sf.read_text(encoding="utf-8"))
        items = data.items() if isinstance(data, dict) else [(x["id"], x) for x in data]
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
            updated.add(qid)

    SCRIPTS_PATH.write_text(json.dumps(entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Merged {len(updated)} / {len(entries)} v2 entries into {SCRIPTS_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
