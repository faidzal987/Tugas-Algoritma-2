const prompt = require('prompt-sync')({sigint:true})
let bulanSekarang = parseInt(prompt("Masukkan bulan saat ini (1-12): "));
let bulanKedepan = parseInt(prompt("Masukkan jumlah bulan ke depan: "));

let bulanPernikahan = (bulanSekarang + bulanKedepan) % 12;

if (bulanPernikahan === 0) {
    bulanPernikahan = 12;
}

console.log("Bulan pernikahan: " + bulanPernikahan);