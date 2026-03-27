// API Configuration
const apiKey = "YOUR_API_KEY";
const OPENWEATHER_API_URL = '';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const weatherResult = document.getElementById('weatherResult');
const loadingSpinner = document.getElementById('loadingSpinner');

// Map variable
let map;
let marker;
let infoWindow;

// Initialize map on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupEventListeners();
});

/**
 * Initialize Google Map
 */
function initializeMap() {
    const defaultLocation = { lat: 7.0731, lng: 125.6121 }; // Davao, Philippines
    
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: defaultLocation,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    });

    // Initialize marker
    marker = new google.maps.Marker({
        map: map,
        position: defaultLocation,
        title: 'Default Location'
    });

    // Initialize info window
    infoWindow = new google.maps.InfoWindow();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    searchBtn.addEventListener('click', searchWeather);
    
    // Allow search on Enter key
    cityInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchWeather();
        }
    });
}

/**
 * Validate city input
 */
function validateInput(city) {
    const trimmedCity = city.trim();
    
    if (trimmedCity === '') {
        showError('Please enter a city name');
        return false;
    }
    
    if (trimmedCity.length < 2) {
        showError('City name must be at least 2 characters');
        return false;
    }
    
    if (!/^[a-zA-Z\s\-']+$/.test(trimmedCity)) {
        showError('City name can only contain letters, spaces, hyphens, and apostrophes');
        return false;
    }
    
    return true;
}

/**
 * Show error message
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    weatherResult.classList.add('hidden');
    loadingSpinner.classList.add('hidden');
}

/**
 * Clear error message
 */
function clearError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    weatherResult.classList.add('hidden');
    clearError();
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

/**
 * Fetch weather data from OpenWeather API
 */
async function fetchWeatherData(city) {
    try {
        showLoading();
        
        // Validate API key
        if (OPENWEATHER_API_KEY === 'YOUR_OPENWEATHER_API_KEY') {
            showError('Please set your OpenWeather API key in script.js');
            hideLoading();
            return null;
        }
        
        const url = `${OPENWEATHER_API_URL}?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
        
        const response = await fetch(url);
        
        // Handle HTTP errors
        if (!response.ok) {
            if (response.status === 404) {
                showError('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                showError('Invalid API key. Please check your OpenWeather API key.');
            } else if (response.status === 429) {
                showError('Too many requests. Please wait a moment and try again.');
            } else {
                showError(`API Error: ${response.status} ${response.statusText}`);
            }
            hideLoading();
            return null;
        }
        
        const data = await response.json();
        
        // Validate response data
        if (!data || !data.main || !data.weather) {
            showError('Invalid weather data received. Please try again.');
            hideLoading();
            return null;
        }
        
        hideLoading();
        return data;
        
    } catch (error) {
        console.error('Fetch error:', error);
        
        // Handle network errors
        if (error instanceof TypeError) {
            showError('Network error. Please check your internet connection and try again.');
        } else {
            showError(`Error: ${error.message}`);
        }
        
        hideLoading();
        return null;
    }
}

/**
 * Display weather data
 */
function displayWeatherData(data) {
    try {
        // Extract data from API response
        const cityName = data.name;
        const country = data.sys.country;
        const temperature = Math.round(data.main.temp);
        const weatherDescription = data.weather[0].main;
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const pressure = data.main.pressure;
        const latitude = data.coord.lat;
        const longitude = data.coord.lon;
        const currentDate = new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Update HTML elements
        document.getElementById('cityName').textContent = `${cityName}, ${country}`;
        document.getElementById('weatherDate').textContent = currentDate;
        document.getElementById('temp').textContent = temperature;
        document.getElementById('weatherDesc').textContent = weatherDescription;
        document.getElementById('humidity').textContent = humidity;
        document.getElementById('windSpeed').textContent = windSpeed.toFixed(2);
        document.getElementById('pressure').textContent = pressure;
        
        // Show weather result
        weatherResult.classList.remove('hidden');
        
        // Update map
        updateMap(latitude, longitude, cityName, weatherDescription, temperature);
        
    } catch (error) {
        console.error('Display error:', error);
        showError('Error displaying weather data. Please try again.');
    }
}

/**
 * Update map with weather location
 */
function updateMap(latitude, longitude, cityName, weatherDesc, temperature) {
    try {
        const location = { lat: latitude, lng: longitude };
        
        // Center map on new location
        map.setCenter(location);
        map.setZoom(12);
        
        // Update marker position
        marker.setPosition(location);
        
        // Update info window
        const infoContent = `
            <div style="padding: 10px; font-family: Arial;">
                <strong style="font-size: 14px;">${cityName}</strong><br/>
                <span style="font-size: 12px;">Temperature: ${temperature}°C</span><br/>
                <span style="font-size: 12px;">Weather: ${weatherDesc}</span>
            </div>
        `;
        
        infoWindow.setContent(infoContent);
        infoWindow.open(map, marker);
        
    } catch (error) {
        console.error('Map update error:', error);
        showError('Error updating map. Please try again.');
    }
}

/**
 * Main search function
 */
async function searchWeather() {
    const city = cityInput.value;
    
    // Validate input
    if (!validateInput(city)) {
        return;
    }
    
    // Fetch weather data
    const weatherData = await fetchWeatherData(city);
    
    // Display weather data if fetch was successful
    if (weatherData) {
        displayWeatherData(weatherData);
        cityInput.value = ''; // Clear input field
    }
}

// Add error handling for Google Maps API
window.addEventListener('error', function(event) {
    if (event.message && event.message.includes('google')) {
        showError('Google Maps API error. Please check your API key in index.html.');
    }
});
