/** URL merupakan standard library untuk bekerja dengan URL
https://nodejs.org/dist/latest-v16.x/docs/api/url.html 
*/

import { URL } from "url";

const pzn = new URL("https://nodejs.org/dist/latest-v16.x/docs/api/");
console.info(pzn.toString());
console.info(pzn.protocol);
console.info(pzn.host);
console.info(pzn.pathname);
console.info(pzn.searchParams);

/**
 * mengubah URL
 * 
 * import { URL } from "url";
 * 
 * const pzn = new URL("https://nodejs.org/dist/latest-v16.x/docs/api/");
 * 
 * pzn.host = "www.nodejs.org";
 * const searchParam = pzn.searchParams;
 * searchParam.append("status", "premium")
 * 
 * console.info(pzn.toString());
 */