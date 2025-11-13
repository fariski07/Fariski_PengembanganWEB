function cekGenapGanjil(angka) {
    if (typeof angka !== 'number') {
    console.error("input harus berupa angka");
    return;    
    }
    if (angka % 2 === ) {
      console.log("Bilangan Genap");
    } else {
      console.log("Bilangan Ganjil");  
    }  
}

cekGenapGanjil(4);
cekGenapGanjil(13);
cekGenapGanjil("lima");

