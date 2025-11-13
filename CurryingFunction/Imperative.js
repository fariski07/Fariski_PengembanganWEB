function hitungBilanganGenap(arr) {
    var count = 0;
    for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        count++;
    }    
  }
  return count
}

var angka = [1, 2, 3, 4, 5, 6];
var jumlahGenap = hitungBilanganGenap(angka)
console.log(jumlahGenap);