// Doc : https://nodejs.org/en/learn/manipulating-files/reading-files-with-nodejs

const fs = require('node:fs');
fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

// 1. Mettre les nombres du fichier dans un tableau
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split
  const tableau = data.split("\n")

// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/parseInt
  const number = tableau.map((str) => parseInt(str, 10))

// 2. Parcourir le tableau et compter combien de fois chaque nombre apparaît
// Inspiré de : https://www.youtube.com/watch?v=m7sPv7uu7UU
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const accu = number.reduce((acc, x)=>{

    acc[x] = ++acc[x] || 1 
    return acc
  },{})
  
  // 3. Trouver les 3 nombres qui apparaissent le plus
  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/entries
  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Spread_syntax
  const result = Object.entries(accu)
  const top3 = [...result].sort((a, b) => b[1] - a[1]).slice(0, 3);
  
  // 4. Multiplier ces 3 nombres entre eux et afficher le résultat
  const resultat = top3[0][0] * top3[1][0] * top3[2][0];

  console.log(resultat)
  
});