const a = 3;
let b = 2;

console.log('Hello World');

console.log(a + b);

const heure = new Date().getHours();
const minutes = new Date().getMinutes();
console.log(heure + 'h' + minutes);  // Affiche l'heure actuelle

if (heure < 12) {                    //condition pour afficher le message selon l'heure
    message = 'salut';}
    else if (heure < 18) {
        message = 'Bon après-midi';
    }
    else {
        message = 'Bonsoir';
    }
console.log(message);// Affiche le message 

const projets = ['NousDeux', 'NeurAlgency', 'Sneekito'];
console.log(projets[0]); // Affiche le premier projet
for (const projet of projets) {
    console.log(projet); }// Affiche tous les projets

// Affiche les projets directement dans le HTML
const liste = document.getElementById('liste-projets');
for (const projet of projets) {
    const li = document.createElement('li');
    li.textContent = projet;
    liste.appendChild(li);
}