const prompt = require('prompt-sync')({sigint:true})
let jamMasuk = parseInt(prompt("Masukkan jam masuk: "));
let jamKeluar = parseInt(prompt("Masukkan jam keluar: "));

let lamaParkir;

if (jamKeluar >= jamMasuk) {
    lamaParkir = jamKeluar - jamMasuk;
} else {
    lamaParkir = (12 - jamMasuk) + jamKeluar;
}

let biaya;

if (lamaParkir <= 2) {
    biaya = 2000;
} else {
    biaya = 2000 + (lamaParkir - 2) * 500;
}

console.log("Lama parkir: " + lamaParkir + " jam");
console.log("Biaya parkir: Rp" + biaya);