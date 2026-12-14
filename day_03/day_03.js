
// Doc : https://nodejs.org/en/learn/manipulating-files/reading-files-with-nodejs
const fs = require('node:fs');
fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  // 1. Mettre les lignes de la carte dans un tableau (une grille)
  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split
  const tableau = data.split("\n")

  // 2. Parcourir la grille (lignes et colonnes) avec une boucle, pour regarder chaque case
  // doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
  // doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for
  tableau.forEach((ligne, position) => 
    { for (let i = 0; i < ligne.length ; i++) {
      
   
    }
    })

// 3 et 4. Compter les carrés
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/if...else
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Strict_equality
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Logical_AND
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Increment
  let nbCarres = 0   // le compteur, créé AVANT les boucles (let, car il va changer)

  tableau.forEach((ligne, position) => {
    for (let i = 0; i < ligne.length; i++) {
      // Ici, le programme est sur la case (position, i)

     if (
    tableau[position][i] === '#' &&
    tableau[position][i + 1] === '#' &&
    tableau[position + 1][i] === '#' &&
    tableau[position + 1][i + 1] === '#'
    ) {
    nbCarres++; 
     }
    }
  })
  // 5. Afficher le nombre total de carrés
  console.log(nbCarres)
});