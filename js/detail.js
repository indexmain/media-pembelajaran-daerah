// ============================================
// DETAIL ALAT MUSIK DAERAH
// ============================================

// Mengambil parameter id dari URL
const parameter = new URLSearchParams(window.location.search);

// Ambil id dari URL
let id = parameter.get("id");

// Jika URL tidak memiliki id, ambil dari localStorage
if(!id){
    id = localStorage.getItem("idMusik");
}

// Mencari data berdasarkan id
const alat = dataAlatMusik.find(item => item.id == id);

// ============================================
// Jika data ditemukan
// ============================================

if(alat){

    // Nama
    document.getElementById("nama").textContent = alat.nama;

    // Gambar
    document.getElementById("gambar").src = alat.gambar;
    document.getElementById("gambar").alt = alat.nama;

    // Klik gambar untuk memperbesar

    document.getElementById("gambar").onclick=function(){

        bukaGambar(alat.gambar);

    };

    // Asal Daerah
    document.getElementById("asal").textContent = alat.asal;

    // Link Google Maps
    document.getElementById("maps").href = alat.maps;

    // Audio
    document.getElementById("audio").src = alat.audio;

    // Deskripsi
    document.getElementById("deskripsi").textContent = alat.deskripsi;

    // Cara Memainkan
    document.getElementById("cara").textContent = alat.cara;

    // Fungsi
    document.getElementById("fungsi").textContent = alat.fungsi;

    // Fakta Menarik
    document.getElementById("fakta").textContent = alat.fakta;

}

// ============================================
// Jika data tidak ditemukan
// ============================================

else{

    document.querySelector(".container").innerHTML = `

        <div style="
            background:white;
            padding:40px;
            border-radius:20px;
            text-align:center;
            box-shadow:0 10px 20px rgba(0,0,0,.15);
        ">

            <h1 style="color:red;">Data Tidak Ditemukan</h1>

            <p style="margin:20px 0;">
                Data alat musik yang Anda pilih tidak tersedia.
            </p>

            <a href="belajar.html"
            style="
                text-decoration:none;
                background:#1d3557;
                color:white;
                padding:12px 25px;
                border-radius:10px;
                display:inline-block;
            ">
                ← Kembali ke Menu Belajar
            </a>

        </div>

    `;

}

//=====================================
// POPUP GAMBAR
//=====================================

function bukaGambar(src){

document.getElementById("popupGambar").style.display="flex";

document.getElementById("gambarPopup").src=src;

}

//=====================================
// TUTUP POPUP
//=====================================

function tutupGambar(){

document.getElementById("popupGambar").style.display="none";

}

//=====================================
// Klik Background untuk Menutup
//=====================================

document.getElementById("popupGambar").onclick=function(e){

if(e.target.id=="popupGambar"){

tutupGambar();

}

}