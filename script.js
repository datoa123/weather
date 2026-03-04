async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "7475dbbb14cd25f5b85b0d33de8bc8ac";
    const resultDiv = document.getElementById("weatherResult");

    if (!city) {
        resultDiv.innerHTML = "Please Enter A City Name!";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Could Not Find City");
        }

        const data = await response.json();

        resultDiv.innerHTML = `
            <h3>${data.name}</h3>
            <p><strong>Tempature:</strong> ${data.main.temp} °C</p>
            <p><strong>Weather:</strong> ${data.weather[0].description}</p>
            <p><strong>humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        resultDiv.innerHTML = error.message;
    }
}