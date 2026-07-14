function register(){

let nama=document.getElementById("nama").value;

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

let konfirmasi=document.getElementById("konfirmasi").value;

if(password!=konfirmasi){

alert("Password tidak sama");

return;

}

let user={

nama:nama,

username:username,

password:password

};

localStorage.setItem("user",JSON.stringify(user));

alert("Registrasi berhasil");

window.location.href="login.html";

}