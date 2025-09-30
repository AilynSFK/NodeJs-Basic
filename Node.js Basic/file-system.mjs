/*File System merupakan standard library yang bisa digunakan untuk memanipulasi file system
Dalam File System, terdapat 3 jenis library
Pertama library yang bersifat blocking atau synchronous
Kedua library yang bersifat non-blocking atau asynchronous menggunakan callback
Ketika library yang bersifat non-blocking atau asynchronous tapi menggunakan promise
https://nodejs.org/dist/latest-v16.x/docs/api/fs.html 

jngn gunakan ini di project nyata krn dia akan melakukkan blocking*/

import fs from "fs";

const buffer = fs.readFileSync("file-system.mjs");

console.info(buffer.toString());

fs.writeFileSync("temp.txt", "Hello World");