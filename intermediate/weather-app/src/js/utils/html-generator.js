import {
  createLanguageSettings,
  citySearchList,
  weatherData,
  hourlyWeather,
  selectedHourlyForecastDay,
  favoritesList,
  searchFavorites,
} from "../../config/init-state.js";
import {
  settingUnitsScreenDom,
  settingLanguageScreenUlDom,
  searchPlaceListDom,
  otherTodayInfoContainer,
  dailyForecastDom,
  hourlyForecastListDom,
  favoritesListElementDom,
  searchFavoritesInputDom,
} from "../constant/dom-elements.js";

import { typeLabels } from "../locales/locales.js";
import { getCurrentLang, t } from "../locales/i18n.js";
import {
  setUnitsText,
  setUnitsValue,
  getUvIndexCategory,
  setWeatherIcon,
  setWeatherIconText,
  reductionDayOfWeek,
  getTimeType,
} from "./utils.js";

let settingList = null;
export async function renderSettingList() {
  if (settingList === null) {
    settingList = createLanguageSettings();
  }
  settingUnitsScreenDom.insertAdjacentHTML(
    "beforeend",
    getUnitSettingListTemplate(),
  );

  settingLanguageScreenUlDom.innerHTML = getLanguageSettingListTemplate();
}

function getUnitSettingListTemplate() {
  let unitSettingElementHtml = ``;
  let unitSettingGroupHtml = ``;
  for (const key in settingList.units) {
    if (!Object.hasOwn(settingList.units, key)) continue;

    const element = settingList.units[key];

    if (typeof element === "string") {
      continue;
    }

    for (const key in element) {
      if (!Object.hasOwn(element, key)) continue;

      let activeClass = "";
      let hidden = "hidden";

      const nestedElement = element[key];

      if (typeof nestedElement === "string") {
        continue;
      }

      if (nestedElement.isChecked) {
        activeClass = "active-setting-item";
        hidden = "";
      }

      unitSettingElementHtml += getUnitSettingElementHtml({
        activeClass: activeClass,
        name: nestedElement.name,
        checked: nestedElement.isChecked,
        hidden: hidden,
        id: nestedElement.id,
      });

      activeClass = "";
      hidden = "hidden";
    }

    unitSettingGroupHtml += getUnitSettingGroupHtml({
      name: element.title,
      id: element.label,
      elementList: unitSettingElementHtml,
    });

    unitSettingElementHtml = ``;
  }

  return unitSettingGroupHtml;
}

function getUnitSettingGroupHtml({ name, id, elementList }) {
  return `
    <div class="setting-block">
        <p id="${id}">${name}</p>
        <ul role="radiogroup" aria-labelledby="${id}">
            ${elementList}
        </ul>
    </div>
    `;
}

function getUnitSettingElementHtml({ activeClass, name, checked, hidden, id }) {
  return `
    <li>
        <button class="setting-item ${activeClass}" id=${id} type="button" role="radio" aria-checked="${checked}">
            <span>${name}</span>
            <svg class="${hidden}" xmlns="http://www.w3.org/2000/svg" width="14" height="11" fill="none" viewBox="0 0 14 11" aria-hidden="true" focusable="false">
            <path class="checkmark" fill="#fff" d="M11.895 1.047c.136-.137.355-.137.464 0l.793.766c.11.136.11.355 0 .464L4.95 10.48a.315.315 0 0 1-.465 0L.82 6.844c-.11-.137-.11-.356 0-.465l.793-.793c.11-.11.328-.11.465 0l2.625 2.652 7.192-7.191Z"/>
            </svg>
        </button>
    </li>
    `;
}

function getLanguageSettingListTemplate() {
  let languageSettingListHtml = ``;
  let activeClass = "";
  let hidden = "hidden";

  for (const key in settingList.language) {
    if (!Object.hasOwn(settingList.language, key)) continue;

    const element = settingList.language[key];

    if (typeof element === "string") {
      continue;
    }

    if (element.isChecked) {
      activeClass = "active-setting-item";
      hidden = "";
    }

    languageSettingListHtml += getLanguageSettingElementHtml({
      activeClass: activeClass,
      checked: element.isChecked,
      name: element.name,
      hidden: hidden,
      id: element.id,
    });

    activeClass = "";
    hidden = "hidden";
  }

  return languageSettingListHtml;
}

function getLanguageSettingElementHtml({
  activeClass,
  checked,
  name,
  hidden,
  id,
}) {
  return `
  <li>
    <button class="setting-item ${activeClass}" id=${id} type="button" role="radio" aria-checked="${checked}">
      <span>${name}</span>
      <svg class="${hidden}" xmlns="http://www.w3.org/2000/svg" width="14" height="11" fill="none" viewBox="0 0 14 11" aria-hidden="true" focusable="false">
        <path class="checkmark" fill="#fff" d="M11.895 1.047c.136-.137.355-.137.464 0l.793.766c.11.136.11.355 0 .464L4.95 10.48a.315.315 0 0 1-.465 0L.82 6.844c-.11-.137-.11-.356 0-.465l.793-.793c.11-.11.328-.11.465 0l2.625 2.652 7.192-7.191Z"/>
      </svg>
    </button>
  </li>
  `;
}

export function renderSearchPlace() {
  searchPlaceListDom.innerHTML = getSearchPlaceListTemplate();
}

function getSearchPlaceListTemplate() {
  let searchPlaceListTepmlate = ``;
  let country, state, place, type;
  for (const key in citySearchList) {
    if (!Object.hasOwn(citySearchList, key)) continue;

    const element = citySearchList[key];
    if (getCurrentLang() === "ru") {
      country = element.country_ru;
      state = element.state_ru;
      place = element.ru;
      type = typeLabels[element.type]?.[getCurrentLang()] ?? element.type;
    }

    if (getCurrentLang() === "en") {
      country = element.country;
      state = element.state;
      place = element.en;
      type = typeLabels[element.type]?.[getCurrentLang()] ?? element.type;
    }
    let placeInfo = createTextSearchPlaceItem({
      country: country,
      state: state,
      place: place,
      type: type,
    });
    searchPlaceListTepmlate += getSearchPlaceElementHtml({
      name: placeInfo,
      id: element.id,
    });
  }

  return searchPlaceListTepmlate;
}

function createTextSearchPlaceItem({ country, state, place, type }) {
  let result = `${type} ${place}, ${state}, ${country}`;
  if (place === state) {
    result = `${type} ${place}, ${country}`;
  }
  return result;
}

function getSearchPlaceElementHtml({ name, id }) {
  return `
  <li>
    <button id="${id}" type="button">
      <span>${name}</span>
    </button>
  </li>
  `;
}

export function renderOtherTodayWeather() {
  otherTodayInfoContainer.innerHTML = getOtherTodayWeatherListTemplate();
}

function getOtherTodayWeatherListTemplate() {
  let otherTodayWeatherListHtml = ``;

  const otherTodayWeatherInfo = {
    feels_like: {
      id: "feels like",
      title: t("feels_like"),
      hidden_text: `${t("feels_like")} ${setUnitsValue({
        weather: "temp",
        value: weatherData.current.apparent_temperature,
      })} ${setUnitsText({ weather: "temp" })}`,
      value: setUnitsValue({
        weather: "temp",
        value: weatherData.current.apparent_temperature,
      }),
      unit: "°",
      isHidden: true,
    },
    humidity: {
      id: "humidity",
      title: t("humidity"),
      hidden_text: false,
      value: weatherData.current.relative_humidity_2m,
      unit: "%",
      isHidden: false,
    },
    wind: {
      id: "wind",
      title: t("wind"),
      hidden_text: `${setUnitsValue({
        weather: "wind",
        value: weatherData.current.wind_speed_10m,
      })} ${setUnitsText({ weather: "wind", useFullInfo: true })}`,
      value: setUnitsValue({
        weather: "wind",
        value: weatherData.current.wind_speed_10m,
      }),
      unit: setUnitsText({ weather: "wind" }),
      isHidden: true,
    },
    prec: {
      id: "prec",
      title: t("precipitation"),
      hidden_text: `${setUnitsValue({
        weather: "precipitation",
        value: weatherData.current.precipitation_probability,
      })} ${setUnitsText({ weather: "precipitation" })}`,
      value: setUnitsValue({
        weather: "precipitation",
        value: weatherData.current.precipitation_probability,
      }),
      unit: setUnitsText({ weather: "precipitation" }),
      isHidden: true,
    },
    pressure: {
      id: "pressure",
      title: t("pressure"),
      hidden_text: `${weatherData.current.surface_pressure} ${t("hpa")}`,
      value: Math.trunc(weatherData.current.surface_pressure),
      unit: t("hpa_mini"),
      isHidden: true,
    },
    uv_index: {
      id: "uv-index",
      title: t("uv_index"),
      hidden_text: `${weatherData.current.uv_index}, ${getUvIndexCategory(weatherData.current.uv_index)}`,
      value: weatherData.current.uv_index,
      unit: "",
      isHidden: true,
    },
    visibility: {
      id: "visibility",
      title: t("visibility"),
      hidden_text: `${weatherData.current.visibility}, ${t("meter")}`,
      value: weatherData.current.visibility,
      unit: t("meter_mini"),
      isHidden: true,
    },
  };
  for (const key in otherTodayWeatherInfo) {
    if (!Object.hasOwn(otherTodayWeatherInfo, key)) continue;

    const element = otherTodayWeatherInfo[key];

    otherTodayWeatherListHtml += getOtherTodayWeatherElementHtml({
      id: element.id,
      title: element.title,
      hidden_text: element.hidden_text,
      value: element.value,
      unit: element.unit,
      isHidden: element.isHidden,
    });
  }

  return otherTodayWeatherListHtml;
}

function getOtherTodayWeatherElementHtml({
  id,
  title,
  hidden_text,
  value,
  unit,
  isHidden,
}) {
  let hiddenText = `<span class="visually-hidden">${hidden_text}</span>`;
  if (!hidden_text) {
    hiddenText = "";
  }
  return `
  <li class="other-today-block" id="${id}">
      <span class="text">${title}</span>
      ${hiddenText}
      <span class="value" aria-hidden="${isHidden}">${value} ${unit}</span>
  </li>
  `;
}

export function renderDailyForecastWeather() {
  dailyForecastDom.innerHTML = getDailyForecasListTemplate();
}

function getDailyForecasListTemplate() {
  let dailyForecastWeatherListHtml = ``;

  const dayOfWeekArr = [
    t("sunday"),
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday"),
  ];

  const unit =
    localStorage.getItem("temperature") === null ||
    localStorage.getItem("temperature") === "celsius"
      ? t("celsius_without_util")
      : t("fahrenheit_without_util");

  for (let i = 0; i < 7; i++) {
    let dayValue = setUnitsValue({
      weather: "temp",
      value: weatherData.daily.temperature_2m_max[i],
    });
    let nightValue = setUnitsValue({
      weather: "temp",
      value: weatherData.daily.temperature_2m_min[i],
    });

    const dayNumber = new Date(weatherData.daily.time[i]).getDay();
    const hidden_text = t("dailyTemp", {
      value1: dayValue,
      value2: nightValue,
      unit: unit,
    });

    dailyForecastWeatherListHtml += getDailyForecastElementHtml({
      dayOfWeekFull: dayOfWeekArr[dayNumber],
      date: weatherData.daily.time[i],
      dayOfWeekMini: reductionDayOfWeek(dayNumber),
      image: setWeatherIcon({
        weatherCodeDaily: weatherData.daily.weather_code[i],
      }),
      imgAlt: setWeatherIconText({
        weatherCodeDaily: weatherData.daily.weather_code[i],
      }),
      dayValue: dayValue,
      NightValue: nightValue,
      hiddentext: hidden_text,
    });
  }

  return dailyForecastWeatherListHtml;
}

function getDailyForecastElementHtml({
  dayOfWeekFull,
  date,
  dayOfWeekMini,
  image,
  imgAlt,
  dayValue,
  NightValue,
  hiddentext,
}) {
  return `
  <li class="daily-forecast-block">
    <span class="visually-hidden">${dayOfWeekFull}</span>
    <time class="df-day-of-week" datetime="${date}" aria-hidden="true">${dayOfWeekMini}</time>

    <img src="${image}" alt="${imgAlt}">

    <div class="df-bottom">
      <span class="visually-hidden">${hiddentext}</span>
      <span class="day-temp" aria-hidden="true">${dayValue}°</span>
      <span class="night-temp" aria-hidden="true">${NightValue}°</span>
    </div>
  </li>
  `;
}

export function renderHourlyForecastWeather() {
  hourlyForecastListDom.innerHTML = getHourlyForecastListTemplate();
}

function getHourlyForecastListTemplate() {
  let hfWeather;
  if (selectedHourlyForecastDay.id === "") {
    hfWeather = Object.values(hourlyWeather)[0];
  } else {
    hfWeather = hourlyWeather[selectedHourlyForecastDay.id];
  }

  let hourlyForecastListHtml = ``;

  for (const key in hfWeather) {
    if (!Object.hasOwn(hfWeather, key)) continue;

    const element = hfWeather[key];

    hourlyForecastListHtml += getHourlyForecastElementHtml({
      image: setWeatherIcon({ weatherCodeDaily: element.weatherCode }),
      imageAlt: setWeatherIconText({ weatherCodeDaily: element.weatherCode }),
      timeValue: getTimeType({ time: element.time })[0],
      timeType: getTimeType({ time: element.time })[1],
      hiddenText: "test",
      tempValue: setUnitsValue({
        weather: "temp",
        value: element.temperature,
      }),
    });
  }
  return hourlyForecastListHtml;
}

function getHourlyForecastElementHtml({
  image,
  imageAlt,
  timeValue,
  timeType,
  hiddenText,
  tempValue,
}) {
  return `
  <li class="hourly-forecast-element">
    <img src="${image}" alt="${imageAlt}">
    <div class="hourly-forecast-time">
      <span class="time-value">${timeValue}</span>
      <span class="time-unit">${timeType}</span>
    </div>

    <div class="hourly-forecast-temp">
      <span class="visually-hidden">${hiddenText}</span>
      <span class="value" aria-hidden="true">${tempValue}°</span>
    </div>
  </li>
  `;
}

export function renderFavoritesList() {
  favoritesListElementDom.innerHTML = getFavoritesListTemplate();
}

function getFavoritesListTemplate() {
  let favorites;

  if (searchFavorites.length === 0 && searchFavoritesInputDom.value === "") {
    favorites = favoritesList;
  } else {
    favorites = searchFavorites;
  }
  let favoritesListHtml = ``;
  let place, country, state;
  for (let i = 0; i < favorites.length; i++) {
    const element = favorites[i];
    if (getCurrentLang() === "ru") {
      place = element.ru;
      country = element.country_ru;
      state = element.state_ru;
    }
    if (getCurrentLang() === "en") {
      place = element.en;
      country = element.country;
      state = element.state;
    }
    const type = typeLabels[element.type]?.[getCurrentLang()] ?? element.type;
    let placeInfo = createTextSearchPlaceItem({
      country: country,
      state: state,
      place: place,
      type: type,
    });

    favoritesListHtml += getFavoritesElemntHtml({
      lat: element.latitude,
      lon: element.longitude,
      place: `${placeInfo}`,
      labelPlaceBtn: t("select_from_favorites", {
        place: placeInfo,
      }),
      label: t("remove_from_favorites", { place: placeInfo }),
    });
  }

  return favoritesListHtml;
}

function getFavoritesElemntHtml({ lat, lon, place, labelPlaceBtn, label }) {
  return `
  <li class="list-element" data-lat='${lat}' data-lon='${lon}'>
  <button class="place-favorite-btn"
      type="button"
      aria-label="${labelPlaceBtn}">
    <span class="favorites-element-name">${place}</span>
    <button 
      class="delete-favorites-btn" 
      type="button"
      aria-label="${label}"> 
      <span aria-hidden="true">★</span>
    </button>
  </button>
  </li>
  `;
}
