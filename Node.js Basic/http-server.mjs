/**Standard Library HTTP juga tidak hanya bisa digunakan untuk membuat HTTP Client, tapi juga bisa digunakan untuk membuat HTTP Server
Untuk kasus sederhana, cocok sekali jika ingin membuat HTTP Server menggunakan standard library NodeJS, namun untuk kasus yang lebih kompleks, direkomendasikan menggunakan library atau framework yang lebih mudah penggunaannya
https://nodejs.org/dist/latest-v16.x/docs/api/http.html 
 */

//simple http server

/*import http, { request } from "http";

const server = httpcreateServer((request, response) => {
    response.write("Hello World");
    response.end();
});

server.listen(3000);*/


//request response http server

import http from "http";

const server = http.createServer((request, response) => {
    if (request.method === "POST") {
        request.addListener("data", function(data) {
            response.setHeader("Content-Type", "application/json");
            response.write(data);
            response.end();
        })
    } else {
        response.write("Hello World");
        response.end();
    }
});

server.listen(3000);