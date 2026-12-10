export async function getWeather() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  const params = {
    latitude: setCoord({ lat: true }),
    longitude: setCoord({ lon: true }),
    hourly: ["temperature_2m", "weather_code"],
    current: [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "weather_code",
      "wind_speed_10m",
      "surface_pressure",
      "uv_index",
      "visibility",
      "precipitation_probability",
    ],
    daily: ["weather_code", "temperature_2m_max", "temperature_2m_min"],
    forecast_days: 7,
  };

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", params.latitude);
  url.searchParams.set("longitude", params.longitude);
  url.searchParams.set("hourly", params.hourly.join(","));
  url.searchParams.set("current", params.current.join(","));
  url.searchParams.set("daily", params.daily.join(","));
  url.searchParams.set("forecast_days", params.forecast_days);
  url.searchParams.set("timezone", "auto");

  try {
    const weatherData = await (
      await fetch(url, { signal: controller.signal })
    ).json();
    return weatherData;
  } finally {
    clearTimeout(timeoutId);
  }
}

function setCoord({ lat, lon }) {
  const lat1 = localStorage.getItem("lat");
  const lon1 = localStorage.getItem("lon");
  const raw = localStorage.getItem("place");
  const place = JSON.parse(raw);
  let result;

  if (lat) {
    if (lat1 !== null) {
      result = lat1;
    } else {
      result = place.latitude;
    }
  }

  if (lon) {
    if (lon1 !== null) {
      result = lon1;
    } else {
      result = place.longitude;
    }
  }

  return result;
}

export async function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      showNotification({ error: true });
      reject(new Error("Geolocation не поддерживается"));
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 5000,
    });
  });
}

export async function fetchGeoLocation({
  locationName,
  latitude,
  longitude,
  lang,
}) {
  let url = "";
  if (locationName) {
    url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}&limit=1&accept-language=${lang}`;
  }

  if (latitude && longitude) {
    url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&limit=1&accept-language=${lang}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  return data;
}
