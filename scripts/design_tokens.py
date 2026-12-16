"""Generate the active portfolio theme and font links from design-system/tokens.json."""
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlencode

REQUIRED = ["--accent","--accent-2","--accent-ink","--bg","--bg-elev","--button-bg","--button-font-size","--button-font-weight","--button-gap","--button-height","--button-hover-bg","--button-hover-border","--button-letter-spacing","--button-padding-x","--button-primary-bg","--button-primary-hover-bg","--button-primary-ink","--button-primary-shadow","--button-radius","--ease","--fg","--fg-2","--fg-3","--font-body","--font-display","--font-mono","--good","--gutter","--gutter-r","--line","--line-strong","--maxw","--panel","--panel-2","--r-lg","--r-md","--r-sm","--step--1","--step-0","--step-1","--step-2","--step-3","--step-4","--step-5","--warm"]

def generate(root: Path) -> str:
    config = json.loads((root / "design-system/tokens.json").read_text(encoding="utf-8"))
    if config["schemaVersion"] != 1:
        raise ValueError("Unsupported design token schema")
    for name, theme in config["themes"].items():
        if theme["colorScheme"] not in ("dark", "light"):
            raise ValueError(f"Invalid color scheme: {name}")
        if set(theme["tokens"]) != set(REQUIRED):
            raise ValueError(f"Token keys must match the required schema: {name}")
        for key, value in theme["tokens"].items():
            if not isinstance(value, str) or not value.strip() or any(c in value for c in (";", "{", "}", "\n", "\r")) or "/*" in value:
                raise ValueError(f"Invalid CSS value: {name}/{key}")
        if not isinstance(theme["googleFonts"], list) or not all(isinstance(f, str) and re.fullmatch(r"[A-Za-z0-9 ]+(?::wght@[0-9;]+)?", f) for f in theme["googleFonts"]):
            raise ValueError(f"Invalid Google Fonts list: {name}")
    active = config["activeTheme"]
    theme = config["themes"][active]
    contract = json.loads((root / "design-system/cds-v2/token-contract.json").read_text(encoding="utf-8"))["canonical"]
    if set(contract) != set(REQUIRED):
        raise ValueError("CDS canonical mapping must cover every legacy key")
    canonical = {key: "--cds-" + value[0].replace(".", "-") for key, value in contract.items()}
    if len(set(canonical.values())) != len(canonical):
        raise ValueError("Duplicate canonical CSS name")
    def canonicalize(value):
        return re.sub(r"var\((--[\w-]+)\)", lambda m: "var(" + canonical.get(m[1], m[1]) + ")", value)
    declarations = [f"  {canonical[key]}: {canonicalize(value)};" for key, value in theme["tokens"].items()]
    declarations += [f"  {key}: var({canonical[key]});" for key in theme["tokens"]]
    body = "\n".join(declarations)
    output = f"/* Generated from design-system/tokens.json; do not edit. */\n:root {{\n{body}\n  color-scheme: {theme['colorScheme']};\n}}\n"
    (root / "assets/css/tokens.css").write_text(output, encoding="utf-8")
    fonts = theme["googleFonts"]
    if not fonts:
        return ""
    query = urlencode([("family", f) for f in sorted(fonts)] + [("display", "swap")], safe=":;@")
    return ('<link rel="preconnect" href="https://fonts.googleapis.com">'
            '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + escape(query, quote=True) + '">')
