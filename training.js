console.log("=== LATIHAN PENJAGA ZOOTOPIA ===");
let character = [
  {
    name: "Judy Hopps",
    distance: 3,
  },
  {
    name: "Nick Wilde",
    distance: 2,
  },
];

let total = new Array(character.length).fill(0);

console.log("Jarak lari per hari:");
for (let i = 0; i < character.length; i++) {
  let name = character[i].name;
  let distance = character[i].distance;
  console.log(name + ":", distance, "km");
}

for (let i = 0; i < 5; i++) {
  console.log("Hari", i + 1 + ":");
  for (let i = 0; i < character.length; i++) {
    let name = character[i].name;
    let distance = character[i].distance;
    total[i] += distance;
    console.log("-", name + ":", distance, "km");
  }
}

console.log("=== TOTAL JARAK SELAMA 5 HARI ===");
for (let i = 0; i < character.length; i++) {
  let name = character[i].name;
  console.log(name + ":", total[i], "km");
}