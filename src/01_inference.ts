//Goal -- Understand when to let Typescript infer types
// ts -- js very well
// when ts will writes the types  / u r going to write
let count =0;
const site = "google";


export function add (a: number, b : number) : number
{
    return a+b;
}
console.log(add(4,5));

let maybe: string | number;
maybe = Math.random() > 0.5 ? "test" : 10;