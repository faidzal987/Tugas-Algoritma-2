const prompt = require('prompt-sync')({sigint:true})
let jamMasuk = parseInt(prompt("Masukkan jam masuk: "));
let jamKeluar = parseInt(prompt("Masukkan jam keluar: "));

let lamaBekerja;

if (jamKeluar >= jamMasuk) {
    lamaBekerja = jamKeluar - jamMasuk;
} else {
    lamaBekerja = (12 - jamMasuk) + jamKeluar;
}

console.log("Lama bekerja " + lamaBekerja + " jam");z