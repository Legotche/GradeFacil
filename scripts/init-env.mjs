import fs from "node:fs"

const pares = [
  ["server/.env.example", "server/.env"],
  ["client/.env.example", "client/.env"],
]

for (const [exemplo, alvo] of pares) {
  if (fs.existsSync(alvo)) {
    console.log("já existe:", alvo)
  } else {
    fs.copyFileSync(exemplo, alvo)
    console.log("criado:", alvo)
  }
}
