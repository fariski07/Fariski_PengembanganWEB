// daftarFilm.js

const daftarFilm = [
  { judul: "Agak Laen", tahun: 2024, genre: ["Horor", "Komedi"] },
  { judul: "Habibie & Ainun", tahun: 2012, genre: ["Drama", "Romantis"] },
  { judul: "Dilan 1990", tahun: 2018, genre: ["Romantis"] },
];

// Menampilkan film
console.log("Daftar Film:");
daftarFilm.forEach((film, index) => {
  console.log(
    `${index + 1}. ${film.judul} (${film.tahun}) - ${film.genre.join(", ")}`
  );
});