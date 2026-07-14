//======================================
// DATA SOAL QUIZ
//======================================

const soal=[

{
jenis:"gambar",
gambar:"assets/gambar/angklung.jpg",
soal:"Nama alat musik pada gambar adalah ....",
pilihan:["Angklung","Gamelan","Tifa","Sasando"],
jawaban:"Angklung"
},

{
jenis:"gambar",
gambar:"assets/gambar/tifa.jpg",
soal:"Nama alat musik pada gambar adalah ....",
pilihan:["Tifa","Gendang","Sasando","Angklung"],
jawaban:"Tifa"
},

{
jenis:"gambar",
gambar:"assets/gambar/sasando.jpg",
soal:"Nama alat musik pada gambar adalah ....",
pilihan:["Sasando","Tifa","Angklung","Gamelan"],
jawaban:"Sasando"
},

{
jenis:"asal",
soal:"Angklung berasal dari daerah ....",
pilihan:["Jawa Barat","Papua","NTT","Jawa Tengah"],
jawaban:"Jawa Barat"
},

{
jenis:"asal",
soal:"Tifa berasal dari daerah ....",
pilihan:["Papua","NTT","Bali","Aceh"],
jawaban:"Papua"
},

{
jenis:"asal",
soal:"Sasando berasal dari daerah ....",
pilihan:["NTT","Papua","Banten","Jawa Barat"],
jawaban:"NTT"
},

{
jenis:"audio",
audio:"assets/audio/gamelan.mp3",
soal:"Suara alat musik berikut adalah ....",
pilihan:["Gamelan","Tifa","Angklung","Sasando"],
jawaban:"Gamelan"
},

{
jenis:"audio",
audio:"assets/audio/angklung.mp3",
soal:"Suara alat musik berikut adalah ....",
pilihan:["Angklung","Tifa","Gamelan","Sasando"],
jawaban:"Angklung"
},

{
jenis:"gambar",
gambar:"assets/gambar/gendang.jpg",
soal:"Nama alat musik pada gambar adalah ....",
pilihan:["Gendang","Tifa","Sasando","Angklung"],
jawaban:"Gendang"
},

{
jenis:"asal",
soal:"Gamelan berasal dari daerah ....",
pilihan:["Jawa Tengah","Papua","NTT","Maluku"],
jawaban:"Jawa Tengah"
}

];

//======================================
// SHUFFLE
//======================================

function shuffle(array){

for(let i=array.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

}

shuffle(soal);

//======================================
// VARIABEL
//======================================

let nomor=0;

let benar=0;

let waktu=20;

let timer;

//======================================
// TAMPILKAN SOAL
//======================================

function tampilSoal(){

clearInterval(timer);

waktu=20;

document.getElementById("timer").innerHTML=
"⏰ Sisa Waktu : "+waktu+" Detik";

timer=setInterval(hitung,1000);

let s=soal[nomor];

document.getElementById("progress").innerHTML=
"Soal "+(nomor+1)+" dari "+soal.length;

document.getElementById("pertanyaan").innerHTML=s.soal;

document.getElementById("gambar").innerHTML="";

document.getElementById("audio").innerHTML="";

//========================
// GAMBAR
//========================

if(s.jenis=="gambar"){

document.getElementById("gambar").innerHTML=
`<img src="${s.gambar}" class="gambar-soal">`;

}

//========================
// AUDIO
//========================

if(s.jenis=="audio"){

document.getElementById("audio").innerHTML=`

<audio controls>

<source src="${s.audio}" type="audio/mpeg">

Browser anda tidak mendukung audio.

</audio>

`;

}

//========================
// ACAK PILIHAN
//========================

let pilihan=[...s.pilihan];

shuffle(pilihan);

const huruf=["A","B","C","D"];

let html="";

pilihan.forEach((p,index)=>{

html+=`

<button class="opsi"

onclick="cek('${p}')">

<span class="huruf">

${huruf[index]}

</span>

<span>

${p}

</span>

</button>

`;

});

document.getElementById("jawaban").innerHTML=html;

}

//======================================
// TIMER
//======================================

function hitung(){

waktu--;

document.getElementById("timer").innerHTML=
"⏰ Sisa Waktu : "+waktu+" Detik";

if(waktu<=0){

cek("");

}

}

//======================================
// CEK JAWABAN
//======================================

function cek(jawab){

clearInterval(timer);

// Cek jawaban

if(jawab===soal[nomor].jawaban){

benar++;

let sound=document.getElementById("soundBenar");

if(sound){

sound.currentTime=0;

sound.play();

}

}else{

let sound=document.getElementById("soundSalah");

if(sound){

sound.currentTime=0;

sound.play();

}

}

// Soal berikutnya

nomor++;

setTimeout(()=>{

if(nomor<soal.length){

tampilSoal();

}else{

let nilai=benar*10;

localStorage.setItem("benarQuiz",benar);

localStorage.setItem("salahQuiz",soal.length-benar);

localStorage.setItem("nilaiQuiz",nilai);

window.location.href="hasil.html";

}

},700);

}

//======================================
// MULAI QUIZ
//======================================

tampilSoal();

//======================================
// KEMBALI KE HOME
//======================================

function kembaliHome(){

let keluar=confirm("Apakah Anda yakin ingin kembali ke Menu Utama?");

if(keluar){

window.location.href="home.html";

}

}