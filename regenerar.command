#!/bin/zsh
# Doble clic: mete catalogo.json dentro de plantilla.html y crea index.html
cd "${0:A:h}" || exit 1
osascript -l JavaScript - "$PWD" <<'EOF'
ObjC.import("Foundation");
function run(a) {
  const leer = n => {
    const s = $.NSString.stringWithContentsOfFileEncodingError(a[0] + "/" + n, $.NSUTF8StringEncoding, null);
    if (s.isNil()) throw new Error("No se puede leer " + n);
    return s.js;
  };
  const cat = JSON.stringify(JSON.parse(leer("catalogo.json"))).replace(/</g, "\\u003c");
  const partes = leer("plantilla.html").split("/*__CATALOGO__*/");
  if (partes.length !== 2) throw new Error("plantilla.html está dañada");
  const ok = $(partes.join(cat)).writeToFileAtomicallyEncodingError(a[0] + "/index.html", true, $.NSUTF8StringEncoding, null);
  if (!ok) throw new Error("No se puede escribir index.html");
  return "index.html regenerado";
}
EOF
