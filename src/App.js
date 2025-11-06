import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState(""); // 1) useState  текст введённого города
  const [weatherData, setWeatherData] = useState(null); // 2) useState  данные о погоде
  const [error, setError] = useState(""); // 2) useState возможную ошибку
  const [requestCount, setRequestCount] = useState(0); // 4) useState — счётчик успешных запросов
  const inputRef = useRef(null);  // 1) useRef — для автофокуса на поле ввода

  const API_KEY = "63828b7832583eac4abf1763f9f58a3c";

   // 1) useEffect — автофокус на input при загрузке страницы
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // 2) Функция для получения данных о погоде
  const getWeather = async () => {
    if (!city.trim()) {
      setError("Enter the name of the city");
      setWeatherData(null);
      return;
    }

    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setWeatherData(null);
        setError("city ​​not found");
      } else {
        // 2) Сохраняем нужные данные о погоде в стейт
        setWeatherData({
          name: data.name,
          temp: data.main.temp,
          description: data.weather[0].description,
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
        });
         // 4) Увеличиваем счётчик запросов при успешном ответе
        setRequestCount((prev) => prev + 1);
      }
    } catch (err) {
      setError("Error receiving data!!");
      setWeatherData(null);
    }
  };

  // 3) useEffect — автообновление данных каждые 60 секунд
  useEffect(() => {
    if (!weatherData) return;

    const interval = setInterval(() => {
      getWeather();
      console.log("Automatic weather update...");
    }, 60000);
  // 3) Очистка интервала при смене города
    return () => clearInterval(interval);
  }, [weatherData, city]);

  return (
    <div className="app">
      <h2>🌦️ Weather</h2>
      <div className="input-container">
        <input
        /*1) Поле ввода города*/
          ref={inputRef}
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Введите город..."
          className="city-input"
        />
        <button onClick={getWeather} className="weather-btn">
          Get weather
        </button>
      </div>
      
      {error && <p className="error">⚠️ {error}</p>}
 {/* 5) Отображение данных о погоде */}
      {weatherData && (
        <div className="weather-card">
          <h3>{weatherData.name}</h3>
          <p>🌡 Temperature: <b>{weatherData.temp} °C</b></p>
          <p>🌤 description <b>{weatherData.description}</b></p>
          <p>💧 Humidity: <b>{weatherData.humidity}%</b></p>
          <p>💨 Wind: <b>{weatherData.windSpeed} м/с</b></p>
        </div>
      )}
 {/* 4) Счётчик запросов */}
      <p className="counter">Запросов выполнено: <b>{requestCount}</b></p>
    </div>
  );
}

export default App;
