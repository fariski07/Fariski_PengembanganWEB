// arrayAsosiatif.js

// Membuat array asosiatif (object)
let tingginama = {
  "Rose": 178,
  "Magnolia": 153,
  "Daisy": 165,
  "Jasmine": 161,
  "Violet": 159
};

// Menampilkan setiap pasangan nama dan tinggi
for (let nama in tingginama) {
  console.log(`${nama} memiliki tinggi ${tingginama[nama]} cm`);
}
