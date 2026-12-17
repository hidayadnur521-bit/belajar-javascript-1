let berat = prompt("Masukkan berat badan (kg):");
let tinggi = prompt("Masukkan tinggi badan (meter):");

let bmi = berat / (tinggi * tinggi);

alert("BMI kamu adalah: " + bmi);

if (bmi < 18.5) {
    alert("Kurus");
}
else if (bmi < 25) {
    alert("Normal");
}
else if (bmi < 30) {
    alert("Gemuk");
}
else {
    alert("Obesitas");
}