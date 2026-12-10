import { setLanguage, setUnits } from "../js/utils/utils.js";
import { t } from "../js/locales/i18n.js";

export function createLanguageSettings() {
  return {
    language: {
      title: "Language",
      english: {
        name: "English",
        id: "eng-btn",
        isChecked: setLanguage({ lang: "en" }),
      },
      russian: {
        name: "Russian",
        id: "ru-btn",
        isChecked: setLanguage({ lang: "ru" }),
      },
    },
    units: {
      title: t("units"),
      temperature: {
        title: t("temperature"),
        label: "temp-label",
        celcius: {
          name: t("celsius"),
          id: "celsius",
          isChecked: setUnits({ units: "temperature", unitsValue: "celsius" }),
        },
        fahrenheit: {
          name: t("fahrenheit"),
          id: "fahrenheit",
          isChecked: setUnits({
            units: "temperature",
            unitsValue: "fahrenheit",
          }),
        },
      },
      wind_speed: {
        title: t("wind_speed"),
        label: "wind-speed-label",
        kmh: {
          name: t("km_h"),
          id: "kmh",
          isChecked: setUnits({
            units: "wind-speed",
            unitsValue: "kmh",
          }),
        },
        mph: {
          name: t("mph"),
          id: "mph",
          isChecked: setUnits({
            units: "wind-speed",
            unitsValue: "mph",
          }),
        },
      },
      precipitation: {
        title: t("precipitation"),
        label: "precipitation-label",
        millimeters: {
          name: t("millimeters"),
          id: "millimeters",
          isChecked: setUnits({
            units: "precipitation",
            unitsValue: "millimeters",
          }),
        },
        inches: {
          name: t("inches"),
          id: "inches",
          isChecked: setUnits({
            units: "precipitation",
            unitsValue: "inches",
          }),
        },
      },
    },
  };
}

export let settingMenuChoise = null;

export function setSettingMenuChoise(value) {
  settingMenuChoise = value;
}

export let cityData = null;

export function setCityData(value) {
  cityData = value;
}

export let citySearchList = {};

export function setCityList(value) {
  citySearchList = value;
}

export let currentLocation = null;

export function setCurrentLocation(value) {
  currentLocation = value;
}

export let weatherData;

export function setWeatherData(value) {
  weatherData = value;
}

export const weatherCode = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snowfall",
  73: "Moderate snowfall",
  75: "Heavy snowfall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  97: "Heavy thunderstorm",
  99: "Thunderstorm with heavy hail",
};

export let hourlyWeather;

export function setHourlyWeatherData(value) {
  hourlyWeather = value;
}

export let selectedHourlyForecastDay = {
  id: "",
  title: "",
  t: "",
  number: "",
};

export function setSelectedHourlyForecastDay({ id, title, t, number }) {
  selectedHourlyForecastDay.id = id;
  selectedHourlyForecastDay.title = title;
  selectedHourlyForecastDay.t = t;
  selectedHourlyForecastDay.number = number;
}

export let favoritesList =
  JSON.parse(localStorage.getItem("favoritesList")) || [];
export function setFavoritesList(value) {
  favoritesList = value;
}

export let searchFavorites = [];

export function setSearchFavorites(value) {
  searchFavorites = value;
}

export let cityList = [];

export function setCityListStart(value) {
  cityList = value;
}

export let lastDpr = window.devicePixelRatio;
export function setLastDpr(value) {
  lastDpr = value;
}

export let lastScale = window.visualViewport ? window.visualViewport.scale : 1;
export function setLastScale(value) {
  lastScale = value;
}
