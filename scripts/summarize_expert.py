"""Regenerate the descriptive Hi Knowledge summary from the supplied CSV.
Usage: python scripts/summarize_expert.py /path/to/export.csv
The original export is not needed to run the application.
"""
import csv, collections, json, pathlib, sys
root=pathlib.Path(__file__).resolve().parents[1]
with open(sys.argv[1],encoding="utf-8-sig",newline="") as f: rows=list(csv.DictReader(f))
p=json.loads((root/"src/data/publications.json").read_text())["publications"]
out={"source":"Hi Knowledge Biotic Resistance Hypothesis export (user-supplied freshwater-filtered export.csv, December 2026)","network_url":"https://hi-knowledge.org/","rows":len(rows),"distinct_dois":len({r["DOI"].strip().lower() for r in rows if r["DOI"].strip()}),"verdict_counts":dict(collections.Counter(r["support_for_hypothesis"] for r in rows)),"selected_doi_matches":{x["doi"]:[r["support_for_hypothesis"] for r in rows if r["DOI"].strip().lower()==x["doi"].lower()] for x in p}}
(root/"src/data/expert-summary.json").write_text(json.dumps(out,indent=2)+"\n")
print(out)
