#!/usr/bin/env python3
"""Export per-category full narration briefs to /tmp/cat_briefs/<slug>.json for authoring v2 visuals."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path("/tmp/cat_briefs")
OUT.mkdir(parents=True, exist_ok=True)

CAT_SLUGS = {
    "生きもの": "animals",
    "天文": "astronomy",
    "地理": "geography",
    "植物": "plants",
    "音楽": "music",
    "歴史": "history",
    "科学": "science",
    "食と生活": "food",
    "言葉と文化": "culture",
    "からだ": "body",
    "アニメ": "anime",
    "ドラマ": "drama",
    "有名曲": "songs",
    "声優": "seiyuu",
    "映画": "movies",
    "企業・人物": "business",
    "スポーツ・五輪": "sports",
    "お笑い・賞レース": "comedy",
}

qs = {q["id"]: q for q in json.loads((ROOT / "materials" / "questions.json").read_text(encoding="utf-8"))}
vids = json.loads((ROOT / "materials" / "explainer-videos.json").read_text(encoding="utf-8"))

by_slug = {slug: [] for slug in CAT_SLUGS.values()}
for v in vids:
    cat = qs[v["id"]]["category"]
    slug = CAT_SLUGS[cat]
    brief = {
        "id": v["id"],
        "category": cat,
        "title": v["title"],
        "summary": v["summary"],
        "topics": v.get("topics", []),
        "intro": {
            "kicker": v["intro"]["kicker"],
            "headline": v["intro"]["headline"],
            "answerHeadline": v["intro"]["answerHeadline"],
            "answerSub": v["intro"]["answerSub"],
            "lines": [x["text"] for x in v["intro"]["lines"]],
        },
        "insights": [
            {
                "step": ins["step"],
                "headline": ins["headline"],
                "lines": [x["text"] for x in ins["lines"]],
            }
            for ins in v["insights"]
        ],
        "outro_points": v["outro"]["points"],
    }
    by_slug[slug].append(brief)

for slug, items in sorted(by_slug.items()):
    p = OUT / f"{slug}.json"
    p.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"  {slug:12s}: {len(items):2d} videos -> {p}")
print(f"Total exported: {sum(len(x) for x in by_slug.values())}")
