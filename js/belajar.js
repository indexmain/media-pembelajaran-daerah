// ======================================
// Menampilkan Data Alat Musik
// ======================================

let tampil = "";

dataAlatMusik.forEach((musik)=>{

tampil += `

<div class="card" onclick="detail(${musik.id})">

    <img src="${musik.gambar}" alt="${musik.nama}">

    <h3>${musik.nama}</h3>

</div>

`;

});

// Menampilkan ke halaman
document.getElementById("listMusik").innerHTML = tampil;

// ======================================
// Membuka Halaman Detail
// ======================================

function detail(id){

    // Menyimpan id alat musik
    localStorage.setItem("idMusik", id);

    // Pindah ke halaman detail
    window.location.href = "detail.html?id=" + id;

}