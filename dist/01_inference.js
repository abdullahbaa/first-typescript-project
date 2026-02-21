//Goal -- Understand when to let Typescript infer types
// ts -- js very well
// when ts will writes the types  / u r going to write
let count = 0;
const site = "google";
export function add(a, b) {
    return a + b;
}
console.log(add(4, 5));
let maybe;
maybe = Math.random() > 0.5 ? "test" : 10;
