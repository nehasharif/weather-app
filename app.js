function getWeather() {

    let city = document.getElementById("city").value.trim().toLowerCase();
    let weather = document.getElementById("weather");

    if (city === "") {
        weather.innerHTML = "<h3>Please Enter City Name</h3>";
        return;
    }

    let data = {

        karachi: {
            temp: "34°C",
            condition: "Sunny ☀️",
            humidity: "65%",
            wind: "18 km/h"
        },

        lahore: {
            temp: "37°C",
            condition: "Hot 🌤️",
            humidity: "55%",
            wind: "15 km/h"
        },

        islamabad: {
            temp: "29°C",
            condition: "Cloudy ☁️",
            humidity: "70%",
            wind: "12 km/h"
        },

        peshawar: {
            temp: "36°C",
            condition: "Sunny 🌞",
            humidity: "45%",
            wind: "14 km/h"
        },

        quetta: {
            temp: "25°C",
            condition: "Cool 🌥️",
            humidity: "40%",
            wind: "10 km/h"
        }

    };

    if (data[city]) {

        weather.innerHTML = `
            <h2>${city.charAt(0).toUpperCase() + city.slice(1)}</h2>

            <h1 style="font-size:60px;">🌤️</h1>

            <h2>${data[city].temp}</h2>

            <p>${data[city].condition}</p>

            <div class="card">
                <p>💧 Humidity: ${data[city].humidity}</p>
                <p>💨 Wind Speed: ${data[city].wind}</p>
            </div>
        `;

    } else {

        weather.innerHTML = "<h3>City Not Found</h3>";

    }
}