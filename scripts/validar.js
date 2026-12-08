// Verifica se o plano cobre cada capítulo da Bíblia exatamente uma vez.
// Uso: node scripts/validar.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = {};
vm.createContext(ctx);
const src = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
vm.runInContext(src + "\nthis.LIVROS = LIVROS; this.PLANO = PLANO;", ctx);
const { LIVROS, PLANO } = ctx;

function expandir(r) {
  const out = [];
  for (const parte of r.split(";")) {
    const m = parte.trim().match(/^(\S+)\s+(.+)$/);
    if (!m) throw new Error("Referência inválida: " + parte);
    const [, livro, caps] = m;
    if (!LIVROS[livro]) throw new Error("Livro desconhecido: " + livro);
    for (const pedaco of caps.split(",")) {
      const [a, b] = pedaco.split("-").map(Number);
      for (let c = a; c <= (b || a); c++) out.push(livro + "." + c);
    }
  }
  return out;
}

const vistos = new Map();
let erros = 0;
let leituras = 0;
for (const era of PLANO) {
  for (const l of era.leituras) {
    leituras++;
    for (const id of expandir(l.r)) {
      const [livro, c] = id.split(".");
      if (Number(c) < 1 || Number(c) > LIVROS[livro][2]) {
        console.error("Capítulo inexistente:", id, "em", l.t);
        erros++;
      }
      if (vistos.has(id)) {
        console.error("Duplicado:", id, "em", l.t, "e", vistos.get(id));
        erros++;
      }
      vistos.set(id, l.t);
    }
  }
}
let total = 0;
for (const [livro, [nome, , n]] of Object.entries(LIVROS)) {
  for (let c = 1; c <= n; c++) {
    total++;
    if (!vistos.has(livro + "." + c)) {
      console.error("Faltando:", nome, c);
      erros++;
    }
  }
}
console.log(`${PLANO.length} épocas, ${leituras} leituras, ${vistos.size}/${total} capítulos.`);
if (erros) {
  console.error(erros + " erro(s).");
  process.exit(1);
}
console.log("OK: cada capítulo aparece exatamente uma vez.");
