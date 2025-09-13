"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const inputRef = useRef(null);
  const [weather, setWeather] = useState(null);
  // const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [icon, setIcon] = useState("");
  const API_KEY = "4c6af2762498641dd9d89299c5a2a512";

  const iconMap = {
    Clear: "/icons/sunny.png",
    Clouds: "/icons/cloudy.png",
    Rain: "/icons/rain.png",
    Snow: "/icons/snow.png",
    Thunderstorm: "/icons/thunder.png",
    Drizzle: "/icons/drizzle.png",
  };

  useEffect(() => {
    if (weather && weather.weather && weather.weather[0]?.icon) {
      setIcon(
        `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
      );
    } else {
      setIcon("");
    }
  }, [weather]);

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearch = async () => {
    if (city === "") return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric&lang=tr`
      );

      if (!res.ok) {
        throw new Error("Hata");
      }

      const data = await res.json();
      console.log("API sonucu:", data);
      setWeather(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
      setCity("");
    }
  };

  return (
    <div className="container">
      <div>
        <input
          ref={inputRef}
          value={city}
          placeholder="Şehir ismi giriniz.."
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Ara</button>
      </div>

      {/* {loading && <p>Yükleniyor...</p>} */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {weather && (
        <div>
          <img
            src={iconMap[weather.weather[0].main] || "/icons/sunny.png"}
            alt={weather.weather[0].description}
            style={{ width: "50px" }}
          />
          <h2 className="name">{weather.name}</h2>
          <div className="dt">
            <p>{new Date().toLocaleDateString("tr-TR", { weekday: "long" })}</p>
            <p>
              {new Date().toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <p className="now">Şuan</p>
          <p className="hot"> {Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>
          <div className="feel">
            <p>Hissedilen: {Math.round(weather.main.feels_like)}°C |</p>

            <p className="ml">Nem: %{weather.main.humidity}</p>
          </div>
          <hr />
        </div>
      )}
      <div className="cards">
        {weather && (
          <div className="card1">
            <p>
              {new Date(
                new Date().getTime() + 60 * 60 * 1000
              ).toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p> {weather.main.temp}°C</p>
            <p> {weather.weather[0].description}</p>
            <p>Nem: %{weather.main.humidity}</p>
          </div>
        )}
        {weather && (
          <div className="card2">
            <p>
              {new Date(
                new Date().getTime() + 120 * 60 * 1000
              ).toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p> {weather.main.temp}°C</p>
            <p> {weather.weather[0].description}</p>
            <p>Nem: %{weather.main.humidity}</p>
          </div>
        )}
        {weather && (
          <div className="card3">
            <p>
              {new Date(
                new Date().getTime() + 180 * 60 * 1000
              ).toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p> {weather.main.temp}°C</p>
            <p> {weather.weather[0].description}</p>
            <p>Nem: %{weather.main.humidity}</p>
          </div>
        )}
      </div>
    </div>
  );
}
