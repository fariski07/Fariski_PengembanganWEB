var angka = [1, 2, 3, 4, 5, 6];
var jumlahGenap = angka.filter
(function(x){return x % 2 === 0}).length;
console.log(jumlahGenap);