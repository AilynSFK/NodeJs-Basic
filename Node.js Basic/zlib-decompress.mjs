/*Zlib adalah standard library yang digunakan untuk melakukan kompresi menggunakan Gzip
https://nodejs.org/dist/latest-v16.x/docs/api/zlib.html*/

import zlib from "zlib";
import fs from "fs";

const source = fs.readFileSync("zlib.mjs.txt");
const result = zlib.unzipSync(source);
console.info(result.toString());
