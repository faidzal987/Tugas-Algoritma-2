const prompt = require('prompt-sync')({sigint:true})
let jamMulai = parseInt(prompt("Masukkan jam mulai: "));
let menitMulai = parseInt(prompt("Masukkan menit mulai: "));

let jamSelesai = parseInt(prompt("Masukkan jam selesai: "));
let menitSelesai = parseInt(prompt("Masukkan menit selesai: "));

let waktuMulai = (jamMulai * 60) + menitMulai;
let waktuSelesai = (jamSelesai * 60) + menitSelesai;

if (waktuSelesai < waktuMulai) {
    waktuSelesai += 24 * 60;
}

let selisih = waktuSelesai - waktuMulai;

let jam = Math.floor(selisih / 60);
let menit = selisih % 60;

console.log("Lama waktu: " + selisih + " menit");
console.log("Lama waktu: " + jam + " jam " + menit + " menit");