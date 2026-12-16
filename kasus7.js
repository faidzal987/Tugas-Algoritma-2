const prompt = require('prompt-sync')({sigint:true})
let jumlahKaryawan = parseInt(prompt("Masukkan jumlah karyawan: "));

let totalGaji = 0;

for (let i = 1; i <= jumlahKaryawan; i++) {

    let jamKerja = parseInt(prompt("Masukkan jam kerja karyawan " + i + ": "));

    let gaji;

    if (jamKerja <= 7) {
        gaji = jamKerja * 10000;
    } else {
        let jamNormal = 7;
        let jamLembur = jamKerja - 7;

        gaji = (jamNormal * 10000) + (jamLembur * 15000);
    }

    console.log("Total gaji karyawan " + i + ": Rp" + gaji);

    totalGaji = totalGaji + gaji;
}

console.log("========================");
console.log("Total gaji karyawan: Rp" + totalGaji);