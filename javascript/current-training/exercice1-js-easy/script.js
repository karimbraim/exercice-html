const firstName = 'karim';
let Age = 26
const isSTUDENT = 'true'
const hobbies = ['cinéma' , 'sport' , 'jeux vidéo']
const person = {firstName :'karim', Age:26 , city: 'Colombes'};

console.log(typeof hobbies); 
console.log(typeof person);
console.log(typeof isSTUDENT);
console.log(typeof Age);
console.log(typeof firstName);

function createDescription(age,city) {
    return `j'ai ${Age} ans et j'habite à ${city}`;
};

console.log(createDescription(Age,person.city));

const nameElement = document.querySelector('#name');
nameElement.textContent = firstName;

const descriptionElement = document.querySelector('#description');
descriptionElement.textContent = createDescription(Age,person.city);

const hobbiesElement = document.querySelector('#hobbies');
  
      hobbies.forEach(function(hobby) {
       const li = document.createElement ("li");
       li.textContent = hobby;
       hobbiesElement.appendChild(li);
      
    });
    
const button = document.getElementById('theme-button');
const card = document.querySelector('.card');

button.addEventListener('click', () => {
 card.classList.toggle("card--dark");
});



