const prompt = require('prompt-sync')({sigint:true})
let golongan = parseInt(prompt("Masukkan golongan (1/2): "));
let pemakaian = parseInt(prompt("Masukkan pemakaian listrik: "));

let tarif;
let total;

if (golongan === 1) {
    tarif = 1000;
} else if (golongan === 2) {
    tarif = 2000;
} else {
    console.log("Golongan tidak valid");
}

if (golongan === 1 || golongan === 2) {

    if (pemakaian < 100) {
        pemakaian = 100;
    }

    total = pemakaian * tarif;

    if (pemakaian >= 1000) {
        total = total + (total * 10 / 100);
    }

    console.log("Total pembayaran: Rp" + total);
}