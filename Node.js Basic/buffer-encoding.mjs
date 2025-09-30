/**Buffer merupakan object yang berisikan urutan byte dengan panjang tetap.
Buffer merupakan turunan dari tipe data Uint8Array
https://nodejs.org/dist/latest-v16.x/docs/api/buffer.html 

Buffer juga bisa digunakan untuk melakukan encoding dari satu encoding ke encoding yang lain
Ada banyak encoding yang didukung oleh Buffer, misal utf8, ascii,  hex, base64, base64url dan lain-lain
*/

const buffer = Buffer.from("Vanjerburg Van Vlietzich", "utf-8");

console.info(buffer.toString("base64"));
console.info(buffer.toString("hex"));

const buffer2 = Buffer.from("VmFuamVyYnVyZyBWYW4gVmxpZXR6aWNo", "base64url");

console.info(buffer2.toString("utf-8"));