/**
 * Fungsi untuk menampilkan salam ke terminal
 * Author Instruktur TIK
 * Version 1.0
 * Date: 8 juli 2025
 */

function tampilkansalam() {
    // Menyimpan pesan salam
    const pesan = "Halo! Selamat datang di dunia Node.js";

    //Menapilkan pesan ke terminal
    console.log(pesan);
}

// Mengekspor fungsi agar bisa digunakan di file lain
module.exports = tampilkansalam;