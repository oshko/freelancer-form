/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function freeLancer() {
  const nameRandomIndex = Math.floor(Math.random() * NAMES.length);
  const ocupationRandomIndex = Math.floor(Math.random() * OCCUPATIONS.length);
  const price =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;
  return {
    name: NAMES[nameRandomIndex],
    occupation: OCCUPATIONS[ocupationRandomIndex],
    price: price,
  };
}
console.log(freeLancer());
const freeLancers = Array.from({ length: NUM_FREELANCERS }, freeLancer);

function averageRate(list) {
  let sum = list.reduce((total, el) => total + el.price, 0);
  return sum / list.length;
}

const averageRateOfFreelancers = averageRate(freeLancers);
// free lancer components 
function freeLancerRowComp(candidates) {
  const {name, occupation, price} = candidates;
  const $row = document.createElement("tr");
  $row.innerHTML = `
      <td>${name}</td>
      <td>${occupation}</td>
      <td>${price}</td>
  `;
  return $row;
}

//freelancers
