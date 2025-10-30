/**
 * Aplikasi node.js paling sederhana
 * Memanggil fungsi dan menampilkan nama aplikasi
 */

const namaApp = require('./config/namaApp');  // Import nama aplikasi
const tampilkansalam = require('./fungsi/tampilsalam');  // import fungsi

// Menampilkan nama aplikasi terminal
console.log("Aplikasi:", namaApp);

// Menampilkan salam ke pengguna
tampilkansalam();