const prompt = require('prompt-sync')({sigint:true})
let jumlahPeserta = parseInt(prompt("Masukkan jumlah peserta: "));

let jumlahMinibus = Math.ceil(jumlahPeserta / 7);

console.log("Jumlah minibus: " + jumlahMinibus);