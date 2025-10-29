const readline = require('readline');

// Buat interface untuk baca input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//Minta user memasukkan kalimat
rl.question('Masukkan kalimat: ', (input) => {
  const jumlahKata = input.trim().split(/\s+/).length; // hitung kata
  const jumlahHuruf = input.replace(/\s+/g, '').length; // hitung huruf
  
  console.log(`\nHasil Analisis:`);
  console.log(`- Jumlah kata   : ${jumlahKata}`);
  console.log(`- Jumlah huruf  : ${jumlahHuruf}`);

  rl.close();
})