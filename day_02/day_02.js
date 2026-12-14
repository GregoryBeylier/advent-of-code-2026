// Doc : https://nodejs.org/en/learn/manipulating-files/reading-files-with-nodejs

const fs = require('node:fs');
fs.readFile('exemple.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  
// 1 Créer une boucle for qui ajoute toutes les cases nécessaires (motif roygbv répété)  // Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Loops_and_iteration#linstruction_for
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/length
// Doc : https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Increment
  const emplacement = []
  const nbInstructions = data.length 
  for (let i = 0; i < nbInstructions ; i++) {
      
     emplacement.push('r','o','y','g','b','v')
    }
    console.log(emplacement)
// 2 le robot commence en case 0 ;

// 3 pour chaque instruction, il cherche la prochaine case de la bonne couleur ; 

// 4 Calcule la distance 

// 5 il repars de sa case d'arrivé 

// 6 additionner le tout 

});