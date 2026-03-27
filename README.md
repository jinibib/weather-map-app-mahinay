# Weather & Map Application

## 📋 Project Description

A modern, responsive web application that provides real-time weather data and displays location information on an interactive Google Map. Users can search for any city worldwide to instantly view current weather conditions and see the exact location on a map.

## ✨ Features

- **Real-time Weather Data**: Fetch current weather information using OpenWeather API
- **Interactive Google Maps**: Display location with dynamic markers and info windows
- **City Search**: Search any city in the world
- **Weather Details**: View temperature, weather condition, humidity, wind speed, and pressure
- **Error Handling**: Comprehensive validation and error messages for invalid inputs and network issues
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices
- **User-friendly UI**: Clean, modern design with smooth animations and intuitive navigation

## 🎨 User Interface Components

1. **Header Section**: Title and subtitle
2. **Search Section**: Input field for city name and search button
3. **Weather Display**: Shows temperature, weather condition, and detailed metrics
4. **Google Map**: Interactive map with markers for searched locations
5. **Error Handling**: Clear error messages for various error scenarios


## 📂 Project Structure

```
weather-map-app-yourname/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # JavaScript logic and API integration
└── README.md           # Project documentation (this file)
```
## Guide Question
1. How does your application fetch and display data from the API?

The application uses fetch() to send a request to the OpenWeather API using the city entered by the user. It receives the data in JSON format, then extracts the city name, temperature, and weather description and displays them on the webpage.

2. What role does Google Maps play in your system?

Google Maps is used to display the location of the searched city. It uses the coordinates from the weather API to center the map and place a marker showing the exact location.

3. What errors did you encounter and how did you solve them?

I encountered errors like “City not found” and the map not displaying. I solved them by fixing the API request, checking the API key, and improving error handling in JavaScript using try-catch and validating the API response.

4. Why is validation important in API integration?

Validation ensures that the user inputs correct data before sending a request. It helps prevent errors, avoids unnecessary API calls, and improves the overall reliability of the application.

5. How can this system be improved for real-world use?

The system can be improved by adding a better user interface, search suggestions, loading indicators, mobile responsiveness, and more detailed weather information like humidity and wind speed.



### Weather Result Display
- Shows city name and date
- Displays large temperature reading
- Lists weather condition, humidity, wind speed, and pressure

### Google Map Integration
- Interactive map showing city location
- Marker with info window displaying weather details
- Zoom controls and map navigation


## 👤 Author

**Your Name**
- Jenny Vieve Mahinay

## 🙏 Acknowledgments
