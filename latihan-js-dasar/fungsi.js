function hitungluas(sisi) {
   return sisi * sisi;
}

function hitungKeliling(sisi) {
  return 4 * sisi;
}

function TampilkanPersegi(sisi) {
    let luas = hitungluas(sisi)
    let keliling = hitungKeliling(sisi)
   console.log("=========== Persegi =========");
   console.log("sisi         :", sisi);
   console.log("Luas Persegi :", luas); 
   console.log("Keliling Persegi :", keliling)
   console.log("===========================================\n");
}

TampilkanPersegi(7);
TampilkanPersegi(23);