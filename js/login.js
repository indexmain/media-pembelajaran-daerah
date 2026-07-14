function login(){

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

let user=JSON.parse(localStorage.getItem("user"));

if(user==null){

alert("Silakan daftar terlebih dahulu.");

return;

}

if(username==user.username && password==user.password){

localStorage.setItem("login","true");

window.location.href="home.html";

}else{

alert("Username atau Password salah.");

}

}