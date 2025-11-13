function bagiAngka(a, b) {
    try {
        if (a == 0 ||  b ==  0 ) {
            throw new Error("Error: Tidak bisa membagi dengan nol!");
        } else if (hasil = a / b ) {
            console.log("Hasil pembagian :", hasil);
        }  else {
            console.log("Error : Variabel tidak dikenali");
        }
    } catch (error) {
         console.error(error.message);
    }
}

let angka1 = 10
let angka2= 5

bagiAngka(angka1, angka2);

console.log("Program selesai.");