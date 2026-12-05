#!/usr/bin/env python3
"""Packs manifest.src.json into manifest.json, the file you install.

A manifest carries each tool's code and each view's HTML inline. The source keeps them in separate files for
editing: every {"files": [...]} under a tool's "code" or a view's "html" is replaced with those files' text,
joined in order with a newline.
"""
import json
import pathlib

root = pathlib.Path(__file__).resolve().parent


def inline(value):
    if isinstance(value, dict) and isinstance(value.get("files"), list):
        return "\n".join((root / path).read_text(encoding="utf-8") for path in value["files"])
    return value


doc = json.loads((root / "manifest.src.json").read_text(encoding="utf-8"))
for tool in doc.get("tools", []):
    tool["code"] = inline(tool["code"])
for view in doc.get("views", []):
    view["html"] = inline(view["html"])
(root / "manifest.json").write_text(json.dumps(doc, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print("wrote manifest.json: %d tools, %d views" % (len(doc.get("tools", [])), len(doc.get("views", []))))
