/**Stream adalah standard library untuk kontrak aliran data di NodeJS
Ada banyak sekali Stream object di NodeJS
Stream bisa jadi object yang bisa dibaca, atau bisa di tulis, dan Stream adalah turunan dari EventEmitter
https://nodejs.org/dist/latest-v16.x/docs/api/stream.html 
 */

import fs from "fs"; 

const writer = fs.createWriteStream("target.log");
writer.write("Joe\n");
writer.write("Doe");
writer.close();

const reader = fs.createReadStream("target.log");
reader.on("data", function (data) {
    console.info(data.toString());
    reader.close();
});

