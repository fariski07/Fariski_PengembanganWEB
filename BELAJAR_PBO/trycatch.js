class Animal {
    constructor(name) {
        this.name = name;
    }

    bersuara() {
        try {
          if (!this.name) {
            throw new Error("Nama hewan tidak tersedia!");
          }  
          console.log(`${this.name} mengeluarkan suara.`);
        } catch (error) {
            console.error("Error di dalam method bersuara:", error.message);
        }
    }
}
const kucing = new Animal("kucings");
kucing.bersuara(); // Output: Kucing mengeluarkan suara.

const kosong = new Animal();
kosong.bersuara(); // Ditangani oleh try-catch tapi dalam class