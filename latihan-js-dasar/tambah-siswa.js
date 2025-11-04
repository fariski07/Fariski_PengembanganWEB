const fs = require("fs");
const { json } = require("stream/consumers");

const filepath = "siswa.json";
let daftar = [];

if (fs.existsSync(filepath)) {
    const content = fs.readFileSync(filepath, "utf8");
    daftar = JSON.parse (content);
}

let siswabaru1 = {
    nama : "Sunflower",
    kelas : "Web",
    nilai : [93, 97, 83],
};
let siswabaru2 = {
    nama : "Magnolia",
    kelas : "Web",
    nilai : [98, 77, 68],
};

daftar.push(siswabaru1);
daftar.push(siswabaru2);

fs.writeFileSync(filepath, JSON.stringify(daftar, null, 2));
console.log("data siswa berhasil ditambahkan ke siswa.json");
