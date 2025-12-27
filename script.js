const apiKey = 'DEMO_KEY'; // Replace with your actual NASA API Key

document.addEventListener('DOMContentLoaded', () => {
    getCurrentImageOfTheDay();
    addSearchToHistory();
});

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const imageContainer = document.getElementById('current-image-container');
const historyList = document.getElementById('search-history');

// Handle form submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedDate = searchInput.value;
    getImageOfTheDay(selectedDate);
});

async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${currentDate}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        displayData(data);
    } catch (error) {
        console.error("Error fetching current image:", error);
    }
}

async function getImageOfTheDay(date) {
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.code && data.code !== 200) {
            imageContainer.innerHTML = `<p>Error: ${data.msg}</p>`;
            return;
        }

        displayData(data);
        saveSearch(date);
        addSearchToHistory();
    } catch (error) {
        console.error("Error fetching date image:", error);
    }
}

function displayData(data) {
    imageContainer.innerHTML = `
        <h1>Picture on ${data.date}</h1>
        <img src="${data.url}" alt="${data.title}">
        <h3>${data.title}</h3>
        <p>${data.explanation}</p>
    `;
}

function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem('searches')) || [];
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem('searches', JSON.stringify(searches));
    }
}

function addSearchToHistory() {
    historyList.innerHTML = '';
    const searches = JSON.parse(localStorage.getItem('searches')) || [];
    
    searches.forEach(date => {
        const li = document.createElement('li');
        li.textContent = date;
        li.addEventListener('click', () => {
            getImageOfTheDay(date);
        });
        historyList.appendChild(li);
    });
}