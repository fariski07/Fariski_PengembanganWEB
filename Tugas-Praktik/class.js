class Mahasiswa{
    constructor(nama, nim, jurusan){
        this.nama = nama;
        this.nim = nim;
        this.jurusan = jurusan;
    }
    tampilkanData(){
        console.log(`${this.nama} ${this.nim} ${this.jurusan}`)
    }
    ubahJurusan(jurusanBaru){
        this.jurusan = jurusanBaru;
        console.log($`{this.nam} ${this.jurusan}`)

    }
}
let NamaMahasiswa = new Mahasiswa("John -","TI23321","- Teknik Informatika ");
NamaMahasiswa.tampilkanData()

let Nama_Mahasiswa = new Mahasiswa("Alice -","SI789987","- Teknik Informatika ");
Nama_Mahasiswa.tampilkanData()