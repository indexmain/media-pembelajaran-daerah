if(localStorage.getItem("login")!="true"){

window.location.href="login.html";

}

let user=JSON.parse(localStorage.getItem("user"));

document.getElementById("namaUser").innerHTML=user.nama;

function logout(){

localStorage.removeItem("login");

window.location.href="login.html";

}