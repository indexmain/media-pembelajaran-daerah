// ==========================================
// Mengambil data dari LocalStorage
// ==========================================

let benar = Number(localStorage.getItem("benarQuiz")) || 0;
let salah = Number(localStorage.getItem("salahQuiz"));
let nilai = Number(localStorage.getItem("nilaiQuiz")) || 0;

// Jika data salah belum ada
if (isNaN(salah)) {
    salah = 10 - benar;
}

// ==========================================
// Menampilkan Hasil Quiz
// ==========================================

document.getElementById("nilai").innerHTML =
`
<div style="font-size:25px;font-weight:bold;">Nilai Anda</div>
<div style="font-size:65px;font-weight:bold;">${nilai}</div>
`;

document.getElementById("benar").innerHTML =
`✅ Jawaban Benar : <b>${benar}</b>`;

document.getElementById("salah").innerHTML =
`❌ Jawaban Salah : <b>${salah}</b>`;

// ==========================================
// Pesan Berdasarkan Nilai
// ==========================================

const pesan = document.querySelector(".pesan");

if(nilai == 100){

    pesan.innerHTML =
    "🏆 Luar Biasa! Semua jawaban benar. Kamu sangat mengenal alat musik daerah Indonesia.";

}else if(nilai >= 80){

    pesan.innerHTML =
    "🎉 Hebat! Hasil belajarmu sangat baik. Pertahankan semangat belajarmu.";

}else if(nilai >= 60){

    pesan.innerHTML =
    "😊 Bagus! Kamu sudah memahami sebagian besar materi. Ayo belajar lagi agar lebih baik.";

}else{

    pesan.innerHTML =
    "💪 Jangan menyerah! Pelajari kembali materi alat musik daerah, kemudian coba quiz lagi.";

}

// ==========================================
// Tombol Ulangi Quiz
// ==========================================

function ulangQuiz(){

    window.location.href = "quiz.html";

}

// ==========================================
// Tombol Menu Utama
// ==========================================

function kembaliHome(){

    window.location.href = "home.html";

}