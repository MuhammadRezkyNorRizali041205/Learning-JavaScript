var n = 100;
console.log(n);

var n = 20;
console.log(n);

let nama = "rezky";
nama = "Muhammad"
console.log(nama);

let nilai = 90;
nilai = 95;
console.log(nilai);

// let punya area sendiri(block scope)

if (true) {
    let pesan = "hello";
    console.log(pesan);
}
//console.log(pesan);//  /perbedaan nya terletak di dalam {}

const nama1 = "rizali";
//nama1 = "nor"// ini yang menyebabkan eror karena const itu artinya constant (tetap)
console.log(nama1);

// // bedanya sama let
// let boleh ganti isi
// buat nilai berubah

// const
// tidak boleh ganti isi
// buat nilai tetap

const angka = [1,2,3];
angka.push(4);
console.log(angka);

// kalau isinya object atau Array, bisa diubah isinya
// karena yang gk boleh diganti itu kotaknya, bukan isi dalam kotaknya

let lapar = false;
console.log(lapar);


let a = 10;
let b = 2;

console.log( a + b);
console.log( a -b);
console.log( a *b);
console.log( a /b);

let umur = 20;

if (umur >= 18) {
    console.log("sudah dewasa");
}

function sapa() {
    console.log("halo");
}

sapa();

for (let i = 1; i <=6; i++) {
    console.log("hello");
}