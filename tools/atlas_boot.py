"""Move the Lesion Atlas program out of the page so the shell can paint first.

resources/metabolic-atlas.html is one document: a small shell (the hub bar, the
header, the empty map) and then the whole program as an inline script. A parser
blocking script holds the first paint until it has been downloaded and run, so
on a slow phone the bar stays blank for the whole program. The program is the
same code, in resources/atlas-boot.<hash>.js, loaded with defer: the shell paints
while it downloads, and it runs before DOMContentLoaded, after atlas-practice.js.

Called from tools/build-atlas.py. Run it on the current page with:

    python3 tools/atlas_boot.py
"""
import hashlib, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "resources" / "metabolic-atlas.html"
RES = ROOT / "resources"
NOTE = "/* Built by tools/atlas_boot.py — do not edit. The Lesion Atlas program, deferred so the page shell can paint before it runs. */\n"


def externalize_atlas_boot(html: str) -> str:
    """Return `html` with its inline atlas program replaced by a deferred script. Writes that file.
    A page that already points at atlas-boot.<hash>.js is returned unchanged."""
    if re.search(r'src="atlas-boot\.[0-9a-f]+\.js"', html):
        return html
    start = html.find("\n<script>\n")
    end = html.find("\n</script>", start if start >= 0 else 0)
    if start < 0 or end < 0:
        raise SystemExit("atlas boot: the page has no inline program to move")
    body = html[start + len("\n<script>\n"):end]
    if "const PATHS" not in body and "function setView(" not in body:
        raise SystemExit("atlas boot: the inline script is not the atlas program")
    if not body.endswith("\n"):
        body += "\n"
    data = (NOTE + body).encode("utf-8")
    name = "atlas-boot.%s.js" % hashlib.sha1(data).hexdigest()[:10]
    (RES / name).write_bytes(data)
    keep = {name}
    try:
        prev = subprocess.run(["git", "-C", str(ROOT), "show", "HEAD:resources/metabolic-atlas.html"],
                              capture_output=True, text=True).stdout
        m = re.search(r'src="(atlas-boot\.[0-9a-f]+\.js)"', prev)
        if m:
            keep.add(m.group(1))
    except Exception:
        pass
    for f in RES.glob("atlas-boot.*.js"):
        if f.name not in keep:
            f.unlink()
    return html[:start] + ('\n<script src="%s" defer></script>' % name) + html[end + len("\n</script>"):]


def main():
    html = OUT.read_text(encoding="utf-8")
    new = externalize_atlas_boot(html)
    if new == html:
        print("atlas boot already external")
        return
    OUT.write_text(new, encoding="utf-8")
    m = re.search(r'src="(atlas-boot\.[0-9a-f]+\.js)"', new)
    size = (RES / m.group(1)).stat().st_size
    print("moved the atlas program to resources/%s (%s bytes); the page is now %s bytes" % (
        m.group(1), f"{size:,}", f"{len(new.encode('utf-8')):,}"))


if __name__ == "__main__":
    sys.exit(main() or 0)
