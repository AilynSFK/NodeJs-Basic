/**Util adalah standard library yang berisikan utility-utility yang bisa kita gunakan untuk mempermudah pembuatan kode program di NodeJS
https://nodejs.org/dist/latest-v16.x/docs/api/util.html 
 */

import util from "util";

console.info("Name : %s", "Ailyn S.k");
console.info("Age : %d", 18);
console.info("Weight : %d kg", 48.5);

const person = {firstName: "Ailyn", lastName: "S.k"};
console.info(util.format("Person : %j", person));