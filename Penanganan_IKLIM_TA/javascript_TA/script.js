
document.addEventListener("DOMContentLoaded", function () {
    // Animasi sederhana saat elemen muncul
    var elemen = document.querySelectorAll(".reveal");
    for (var i = 0; i < elemen.length; i++) {
        elemen[i].classList.add("visible");
    }

    // Tombol tips membuka dan menutup penjelasan
    var tombolTips = document.querySelectorAll(".accordion-button");
    for (var j = 0; j < tombolTips.length; j++) {
        tombolTips[j].addEventListener("click", function () {
            var panel = this.nextElementSibling;
            if (panel.hidden) {
                panel.hidden = false;
            } else {
                panel.hidden = true;
            }
        });
    }

    // Validasi form kontak
    var form = document.querySelector("#contactForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var nama = document.querySelector("#name");
            var email = document.querySelector("#email");
            var pesan = document.querySelector("#message");
            var status = document.querySelector("#formStatus");

            document.querySelector("#nameError").textContent = "";
            document.querySelector("#emailError").textContent = "";
            document.querySelector("#messageError").textContent = "";

            if (nama.value.trim().length < 3) {
                document.querySelector("#nameError").textContent = "Nama minimal 3 karakter.";
                return;
            }

            if (!email.value.includes("@") || !email.value.includes(".")) {
                document.querySelector("#emailError").textContent = "Email belum benar.";
                return;
            }

            if (pesan.value.trim().length < 10) {
                document.querySelector("#messageError").textContent = "Pesan minimal 10 karakter.";
                return;
            }

            status.textContent = "Pesan berhasil dikirim!";
            form.reset();
        });
    }
});
