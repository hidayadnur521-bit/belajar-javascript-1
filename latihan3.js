let nilai = prompt("masukkan nilai ujian anda (0-100):", 0);
nilai = parseFloat(nilai);
let nilaiHuruf;

if (nilai >= 85 && nilai <= 100) {
    nilaiHuruf ="A";
} else if (nilai >= 70 && nilai <= 84) {
    nilaiHuruf = "B";
} else if (nilai >= 55 && nilai <= 69) {
    nilaiHuruf = "C";
} else if (nilai >= 40 && nilai <= 54) {
    nilaiHuruf = "D";
} else if (nilai >= 0 && nilai <= 40) {
    nilaiHuruf = "E";
} else {
    nilaiHuruf = "Tidak valid (masukkan angka 0-100)";
}

document.write("<p>NIlai Ujian: " + nilai + "</P>");
document.write("<P>Nilai Huruf: <strong>" + nilaiHuruf + "</strong></P>");