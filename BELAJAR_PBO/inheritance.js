// Parent class
class Car {
    constructor(merk, kecepatan) {
        this.merk = merk;
        this.kecepatan = kecepatan;
    }

    infoMobil() {
        console.log(`Mobil ${this.merk} memiliki kecepatan ${this.kecepatan} km/jam.`);
    }
}

// child class
class SportsCar extends Car {
    constructor(merk, kecepatan, turbo) {
        super(merk, kecepatan); // Panggil constructor dari Car
        super.turbo, turbo; // Properti tambahan khusus SportsCar

    }

    infoSport() {
        let statusTurbo = this.turbo ? "dengan turbo aktif" : "tanpa turbo";
        console.log(`Mobil sport ${this.merk} berkecepatan ${this.kecepatan} km/jam ${statusTurbo}.`);
    }
}

// Membuat objek dari class Car
const mobilBiasa = new Car("Toyota", 100);
mobilBiasa.infoMobil();

// Membuat objek dari class SportsCar
const mobilSport = new SportsCar("Ferrari", 250, true);
mobilSport.infoSport();