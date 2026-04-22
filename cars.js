// 224229676
const makes = ['VW', 'BMW', 'Benz', 'Audi', 'Ford', 'Toyota'];

const cars = [
    {
        name: 'Beetle',
        type: 'Cars',
        make: 'VW',
        image: 'vw.jpg'
    },
    {
        name: 'Cabriolet',
        type: 'Cars',
        make: 'Toyota',
        image: 'toyota.jpg'
    },
    {
        name: 'Mach 1',
        type: 'Cars',
        make: 'Ford',
        image: '1970-ford-mustang-mach-1.jpg'
    },
    {
        name: 'E30',
        type: 'Cars',
        make: 'BMW',
        image: 'gusheshe.jpg'
    },
    {
        name: 'A4',
        type: 'Cars',
        make: 'Audi',
        image: 'audi.jpg'
    },
    {
        name: 'S-Class',
        type: 'Cars',
        make: 'Benz',
        image: 'mercedes.jpg'
    }
];

let currentCar = null;
let correctCount = 0;
let totalCount = 0;

document.addEventListener('DOMContentLoaded', function() {
    initializeMakesList();
    selectRandomCar();
    setupEventListeners();
});

function initializeMakesList() {
    const makeList = document.getElementById('make-list');
    
    makes.forEach((make) => {
        const option = document.createElement('option');
        option.value = make;
        option.textContent = make;
        makeList.appendChild(option);
    });
}

function selectRandomCar() {
    // Select a random index
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];
    
  
    displayCar();
}

function displayCar() {
    document.getElementById('car-name').textContent = currentCar.name;
    document.getElementById('car-type').textContent = currentCar.type;

    const carImg = document.getElementById('car-img');
    carImg.src = currentCar.image;
    
    
    carImg.classList.remove('hidden');
    
    const guessBtn = document.getElementById('guess-btn');
    guessBtn.classList.remove('disabled');
}

function setupEventListeners() {
    const guessBtn = document.getElementById('guess-btn');
    guessBtn.addEventListener('click', handleGuess);
}

function handleGuess() {
    const guessBtn = document.getElementById('guess-btn');

    guessBtn.classList.add('disabled');
    
    const makeList = document.getElementById('make-list');
    const selectedMake = makeList.value;
  
    if (selectedMake === currentCar.make) {
        correctCount++;
        document.getElementById('correct').textContent = correctCount;
    }
    
    totalCount++;
    document.getElementById('total').textContent = totalCount;
    
    selectRandomCar();
}