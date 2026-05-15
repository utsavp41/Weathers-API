const apiKey = "1e3e8f230b6064d27976e41163a82b77";

async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const weatherDiv = document.getElementById("weather");

    weatherDiv.innerHTML = "Loading...";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {
            weatherDiv.innerHTML = `
                <p style="color:red;">City not found</p>
            `;
            return;
        }

        weatherDiv.innerHTML = `
            <h2>${data.name}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <h3>${data.main.temp}°C</h3>

            <p><b>Weather:</b> ${data.weather[0].main}</p>

            <p><b>Humidity:</b> ${data.main.humidity}%</p>

            <p><b>Wind Speed:</b> ${data.wind.speed} km/h</p>
        `;

    } catch (error) {

        weatherDiv.innerHTML = `
            <p style="color:red;">Something went wrong</p>
        `;

        console.log(error);
    }
}