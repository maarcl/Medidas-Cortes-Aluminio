# Mismo trabajo que regenerar.command, para usar fuera del Mac (GitHub).
import json, pathlib
d = pathlib.Path(__file__).parent
cat = json.dumps(json.loads((d / "catalogo.json").read_text("utf-8")), ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
partes = (d / "plantilla.html").read_text("utf-8").split("/*__CATALOGO__*/")
assert len(partes) == 2, "plantilla.html está dañada"
(d / "index.html").write_text(cat.join(partes), "utf-8")
print("index.html regenerado")
