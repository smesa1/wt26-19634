// a) Jedna ili više cifara, donja crta i najmanje dva znaka.
const broj = /^\d+_.{2,}$/;

console.log("123_ab", broj.test("123_ab")); // true
console.log("7_abc", broj.test("7_abc"));   // true
console.log("123_a", broj.test("123_a"));   // false
console.log("abc_12", broj.test("abc_12")); // false

// b) Provjera formata dd-mm-yyyy, bez provjere kalendara.
const datum = /^\d{2}-\d{2}-\d{4}$/;

console.log("05-09-2026", datum.test("05-09-2026")); // true
console.log("5-9-2026", datum.test("5-9-2026"));     // false
console.log("05/09/2026", datum.test("05/09/2026")); // false
