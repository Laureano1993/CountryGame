const score = document.querySelector('#score');
const results = document.querySelector('.results');
const resultNum = document.querySelector('#result-num');
const btnReset = document.querySelector('.btn-reset');

const flag = document.querySelector('#flag-img');
const btn = document.querySelector('.btn-ok');
const inputCountry = document.querySelector('#input-country');

const countriesAPI = 'https://restcountries.com/v3.1/all?fields=name,translations,flags';
const countries = [];

let countryPC = ''
let countryNumElement = null;
let scoreNum = 0;


const getCountries = async () => {
    try{
        const response = await fetch(countriesAPI);
        const data = await response.json();
        countries.push(...data);
        paintFlag()
    }catch(err){
        console.log(err)
    }
}

const paintFlag = () => {
    const randomNum = Math.floor(Math.random() * countries.length);
    countryNumElement = randomNum;
    flag.setAttribute('src',`${countries[randomNum].flags.png}`);
    countryPC = countries[randomNum].translations.spa.common;
}

const updateScore = () => {
    score.textContent = scoreNum;
}

const updateFlag = () => {
    countries.splice(countryNumElement,1);
    paintFlag();
}

const resetGame = () => {
    btnReset.addEventListener('click',()=> {
        location.reload();
    })
}

const comprobar = () => {
    const country = inputCountry.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    console.log(country);
    inputCountry.value = '';

    if(country.toLowerCase() === countryPC.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')){
        scoreNum++;
        updateScore();
        updateFlag();
    }else{
        results.style.display = 'flex';
        resultNum.textContent = scoreNum;
        resetGame()
    }
}

btn.addEventListener('click',()=> {
    comprobar()
})

inputCountry.addEventListener("keyup",(e)=> {
    const key = e.key;
    key === 'Enter' ? comprobar() : null;
})

getCountries()
score.textContent = scoreNum;