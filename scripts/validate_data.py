"""Validate the curated HOCE schema and cross-document reference integrity.
Optional PDF checks are diagnostics; no source files are redistributed here.
"""
import argparse, collections, json, pathlib, re, unicodedata
from jsonschema import Draft202012Validator
ROOT = pathlib.Path(__file__).resolve().parents[1]
def read(name): return json.loads((ROOT / "src/data" / (name+".json")).read_text())
def norm(s):
    s = unicodedata.normalize("NFKC",s).casefold().replace("\u00ad","")
    return re.sub(r"[^\w]+","",s)
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--pdf-dir",type=pathlib.Path,help="Directory with the user's three annotated PDF files")
    args=parser.parse_args()
    pub, src, schema = map(read,["publications","sources","schema"])
    validator=Draft202012Validator(schema)
    for d in (pub,src): validator.validate(d)
    source_ids={s["source_id"]:s for s in src["sources"]}
    assert len(source_ids)==len(src["sources"]), "Duplicate source IDs"
    ids=set(); refs=0; record_counts=collections.Counter(); direction_counts=collections.Counter()
    def unique(i):
        assert i not in ids, f"Duplicate ID: {i}"
        ids.add(i)
    for p in pub["publications"]:
        pid=p["publication_id"]; unique(pid); unique(p["publication_code"]); record_counts["publications"]+=1
        def walk(v):
            nonlocal refs
            if isinstance(v,dict):
                for key in ("hypothesis_id","test_id","evidence_id"):
                    if key in v: unique(v[key]); record_counts[key]+=1
                if "evidence_direction" in v: direction_counts[v["evidence_direction"]]+=1
                for r in v.get("source_refs",[]):
                    assert r in source_ids, f"Missing source: {r}"
                    assert source_ids[r]["publication_id"]==pid, f"Wrong publication: {r}"
                    refs+=1
                for key,value in v.items():
                    if key!="source_refs": walk(value)
            elif isinstance(v,list):
                for value in v: walk(value)
        walk(p)
    for s in source_ids.values(): assert s.get("original_text","").strip(), s["source_id"]
    print("Schema + ID + reference checks passed:",dict(record_counts),len(source_ids),"sources,",refs,"references")
    print("Evidence directions:",dict(direction_counts))
    if args.pdf_dir:
        import fitz
        configs={"capers_2007":("Capers_2007_HOCE_Annotated.pdf",3134),"petruzzella_2018":("Petruzzella_2018_HOCE_Annotated.pdf",1),"petruzzella_2020":("Petruzzella_2020_HOCE_Annotated.pdf",1)}
        docs={k:fitz.open(args.pdf_dir/v[0]) for k,v in configs.items()}
        c=collections.Counter();unmatched=[]
        for s in source_ids.values():
            if s["source_type"]!="text": c["table_or_figure_manual"]+=1; continue
            k=s["publication_id"]; page=s["page"]; d=docs[k]
            if not isinstance(page,int): c["non_single_page_manual"]+=1;continue
            i=page-configs[k][1]
            if i<0 or i>=len(d): c["page_out_of_range"]+=1;unmatched.append(s["source_id"]);continue
            # PDF column ordering and combined excerpts can prevent exact matching.
            if norm(s["original_text"]) in norm(d[i].get_text()): c["exact_normalized_on_page"]+=1
            else: c["manual_review_required"]+=1; unmatched.append(s["source_id"])
        print("PDF diagnostics:",dict(c));print("Unmatched text sources:",", ".join(unmatched))
        print("This is not a claim that unmatched excerpts are wrong or that tables/figures are verified.")
if __name__=="__main__":main()
