let numeri = [23, 65, 67, 54, 76, 76, 5];
console.log(numeri);

let somma = numeri.reduce( (acc, n)=> acc + n);
console.log(somma);

let media = Math.floor(somma / numeri.length);
console.log(media);

let valMin = numeri.filter( (valori)=> valori < media);
console.log(valMin);

let numValMin = numeri.filter((val)=> val < media );
console.log(numValMin);

let numValMax = numeri.filter((val)=> val > media);
console.log(numValMax);

