import {
  weatherData,
  setHourlyWeatherData,
  selectedHourlyForecastDay,
  hourlyWeather,
  favoritesList,
  searchFavorites,
  cityData,
  lastDpr,
  lastScale,
  setLastScale,
  setLastDpr,
} from "../../config/init-state.js";
import {
  placeInfoDom,
  dayInfoDom,
  temperatureIconValueImgDom,
  temperatureIconValueHiddenTextDom,
  temperatureValueDom,
  hourlyMondayBtnDom,
  hourlyTuesdayBtnDom,
  hourlyWednesdayBtnDom,
  hourlyThursdayBtnDom,
  hourlyFridayBtnDom,
  hourlySaturdayBtnDom,
  hourlySundayBtnDom,
  hourlyForecastChoiceTimeDom,
  hourlyForecastChoiceSpanDom,
  hfTextInfoDom,
  addFavoritesBtnDom,
  emptyFavoritesListDom,
  favoritesListFullDom,
  notFoundFavoritesListDom,
  favoritesListElementDom,
  searchFavoritesInputDom,
  searchPlaceInputDom,
  searchPlaceContainerDom,
  settingListContainerDom,
  favoritesListContainerDom,
  skeletonTempContainerDom,
  skeletonHourlyForecastChoiceDom,
  skeletonHourlyDom,
  skeletonOtherTodayInfoDom,
  skeletonDailyForecastDom,
  temperatureContainerDom,
  otherTodayInfoContainer,
  dailyForecastDom,
  hourlyForecastChoiceBtnDom,
  hourlyForecastListDom,
  apiWeatherError,
  mainHeaderDom,
  mainContentDom,
  alertLive,
  apiWeatherErrorH2Dom,
  apiWeatherErrorPDom,
  apiWeatherErrorRetryBtnDom,
  statusLive,
  skeletonMainTextDom,
  skeletonSearchPlaceInputDom,
  skeletonSearchWeatherBtnDom,
  mainHeader,
  searchPlaceInputTextDom,
  searchWeatherBtnDom,
  skeletonTempContainerTextDom,
  skeletonOtherTodayBlockTextDom,
  skeletonOtherTodayBlockFeelsLikeDom,
  skeletonOtherTodayBlockHumidityDom,
  skeletonOtherTodayBlockWindDom,
  skeletonOtherTodayBlockPrecipitationDom,
  skeletonOtherTodayBlockPressureDom,
  skeletonOtherTodayBlockUVIndexDom,
  skeletonOtherTodayBlockVisibilityDom,
  skeletonSettingBtnDom,
  settingContainerDom,
  skeletonHourlyTitleDom,
  hourlyForecastTitleDom,
  skeletonDailyForecastTitleDom,
  dailyForecastTitleDom,
} from "../constant/dom-elements.js";
import { getCurrentLang, t } from "../locales/i18n.js";
import { locales } from "../locales/locales.js";

import {} from "./html-generator.js";

export function setLanguage({ lang }) {
  const SUPPORTED = ["en", "ru"];

  const browserLang = getBrowserLang();

  const saved = localStorage.getItem("language");

  if (saved !== null) {
    return saved === lang;
  }

  if (browserLang && SUPPORTED.includes(browserLang)) {
    return browserLang === lang;
  }

  return lang === "en";
}

export function setUnits({ units, unitsValue }) {
  if (units === "temperature") {
    return setUnitBoolValue({
      lsKey: "temperature",
      value: unitsValue,
      defaultValue: "celsius",
    });
  }

  if (units === "wind-speed") {
    return setUnitBoolValue({
      lsKey: "wind-speed",
      value: unitsValue,
      defaultValue: "kmh",
    });
  }

  if (units === "precipitation") {
    return setUnitBoolValue({
      lsKey: "precipitation",
      value: unitsValue,
      defaultValue: "millimeters",
    });
  }
}

function setUnitBoolValue({ lsKey, value, defaultValue }) {
  const prec = localStorage.getItem(lsKey);

  if (prec !== null) {
    return prec === value;
  }

  return value === defaultValue;
}

export function getBrowserLang() {
  return typeof navigator !== "undefined"
    ? (navigator.language || "en").split("-")[0]
    : null;
}

export async function getCityData() {
  const response = await fetch("/data/cities-lite.json");
  const db = await response.json();

  return db;
}

export function scoreMatch(el, q) {
  if (el._en === q || el._ru === q) return 3;
  if (el._en.startsWith(q) || el._ru.startsWith(q)) return 2;
  if (el._en.includes(q) || el._ru.includes(q)) return 1;
  return 0;
}

export function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

export function setTodayInfo() {
  setTodayPlace();
  setTodayTime();
  temperatureIconValueImgDom.src = setWeatherIcon({ weatherCodeDaily: false });
  temperatureIconValueImgDom.setAttribute(
    "alt",
    setWeatherIconText({ weatherCodeDaily: false }),
  );
  setTodayTemperature();

  const favorites = favoritesList;

  const raw = localStorage.getItem("place");
  const place = JSON.parse(raw);

  for (let i = 0; i < favorites.length; i++) {
    const element = favorites[i];
    if (
      (place.country === element.country ||
        place.country_ru === element.country_ru) &&
      (place.ru === element.ru || place.en === element.en)
    ) {
      addFavoritesBtnDom.classList.add("is-favorite-item");
      break;
    }
  }
}

export function setTodayPlace() {
  const raw = localStorage.getItem("place");
  const place = JSON.parse(raw);
  if (getCurrentLang() === "ru") {
    placeInfoDom.textContent = `${place.ru}, ${place.country_ru}`;
  }

  if (getCurrentLang() === "en") {
    placeInfoDom.textContent = `${place.en}, ${place.country}`;
  }
}

export function setTodayTime() {
  const monthArr = [
    "",
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "jule",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  const dayOfWeekArr = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const time = weatherData.current.time;
  const currentDate = time.split("T")[0];
  const timeArr = currentDate.split("-");
  const dayNumber = new Date(currentDate).getDay();
  const data = timeArr[2];
  const year = timeArr[0];
  const month = reductionMonth(
    locales[getCurrentLang()]?.[monthArr[timeArr[1]]],
  );
  const dayOfWeek = locales[getCurrentLang()]?.[dayOfWeekArr[dayNumber]];
  const result = `${dayOfWeek}, ${month} ${data}, ${year}`;
  dayInfoDom.setAttribute("datetime", currentDate);
  dayInfoDom.textContent = result;
}

function reductionMonth(month) {
  const notReduction = ["Июль", "Июнь", "Август"];
  if (month.includes(notReduction)) {
    return month;
  }
  return month.slice(0, 3);
}

export function reductionDayOfWeek(day) {
  const dayOfWeekArr = [
    t("sunday"),
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday"),
  ];
  const dayOfWeek = dayOfWeekArr[day];
  if (getCurrentLang() === "ru") {
    if (dayOfWeek === "Вторник" || dayOfWeek === "Среда") {
      return `${dayOfWeek[0]}${dayOfWeek[1]}`;
    } else {
      return `${dayOfWeek[0]}${dayOfWeek[2]}`;
    }
  }

  return dayOfWeek.slice(0, 3);
}

export function setWeatherIcon({ weatherCodeDaily }) {
  let weatherCode;

  if (weatherCodeDaily) {
    weatherCode = weatherCodeDaily;
  } else {
    weatherCode = weatherData.current.weather_code;
  }
  const weatherCodeObj = {
    drizzle: {
      img: "images/icon-drizzle.webp",
      arr: [51, 53, 55, 56, 57],
    },
    fog: {
      img: "images/icon-fog.webp",
      arr: [45, 48],
    },
    overcast: {
      img: "images/icon-overcast.webp",
      arr: [3],
    },
    partlyCloudy: {
      img: "images/icon-partly-cloudy.webp",
      arr: [1, 2],
    },
    rain: {
      img: "images/icon-rain.webp",
      arr: [61, 63, 65, 66, 67, 80, 81, 82],
    },
    snow: {
      img: "images/icon-snow.webp",
      arr: [71, 73, 75, 77, 85, 86],
    },
    storm: {
      img: "images/icon-storm.webp",
      arr: [95, 96, 97, 99],
    },
    sunny: {
      img: "images/icon-sunny.webp",
      arr: [0],
    },
  };

  for (const key in weatherCodeObj) {
    if (!Object.hasOwn(weatherCodeObj, key)) continue;

    const element = weatherCodeObj[key];

    if (element.arr.includes(weatherCode)) {
      return element.img;
    }
  }
}

export function setWeatherIconText({ weatherCodeDaily }) {
  let weatherCode;

  if (weatherCodeDaily) {
    weatherCode = weatherCodeDaily;
  } else {
    weatherCode = weatherData.current.weather_code;
  }

  const weatherCodeObj = {
    drizzle: {
      name: t("drizzle"),
      arr: [51, 53, 55, 56, 57],
    },
    fog: {
      name: t("fog"),
      img: "images/icon-fog.webp",
      arr: [45, 48],
    },
    overcast: {
      name: t("overcast"),
      img: "images/icon-overcast.webp",
      arr: [3],
    },
    partlyCloudy: {
      name: t("partlyCloudy"),
      img: "images/icon-partly-cloudy.webp",
      arr: [1, 2],
    },
    rain: {
      name: t("rain"),
      img: "images/icon-rain.webp",
      arr: [61, 63, 65, 66, 67, 80, 81, 82],
    },
    snow: {
      name: t("snow"),
      img: "images/icon-snow.webp",
      arr: [71, 73, 75, 77, 85, 86],
    },
    storm: {
      name: t("storm"),
      img: "images/icon-storm.webp",
      arr: [95, 96, 97, 99],
    },
    sunny: {
      name: t("sunny"),
      img: "images/icon-sunny.webp",
      arr: [0],
    },
  };

  for (const key in weatherCodeObj) {
    if (!Object.hasOwn(weatherCodeObj, key)) continue;

    const element = weatherCodeObj[key];

    if (element.arr.includes(weatherCode)) {
      return element.name;
    }
  }
}

export function setTodayTemperature() {
  const weatherValueGeo = weatherData.current.temperature_2m;
  let weatherValue =
    weatherValueGeo < 10 && weatherValueGeo > -10
      ? weatherValueGeo
      : Math.trunc(weatherValueGeo);
  if (
    localStorage.getItem("temperature") === null ||
    localStorage.getItem("temperature") === "celsius"
  ) {
    temperatureIconValueHiddenTextDom.textContent = `${weatherValue} ${t("degrees")} ${t("celsius_without_util")}`;
    temperatureValueDom.textContent = weatherValue + "°";
  }

  if (localStorage.getItem("temperature") === "fahrenheit") {
    temperatureIconValueHiddenTextDom.textContent = `${Math.trunc(weatherValue * 1.8 + 32)} ${t("degrees")} ${t("fahrenheit_without_util")}`;
    temperatureValueDom.textContent = Math.trunc(weatherValue * 1.8 + 32) + "°";
  }
}

export function setUnitsText({ weather, useFullInfo }) {
  const untisValueObj = {
    temp: {
      name: "temp",
      localstorage: "temperature",
      unit1: "celsius",
      unit2: "fahrenheit",
      value1: t("celsius_without_util"),
      value2: t("fahrenheit_without_util"),
    },

    wind: {
      name: "wind",
      localstorage: "wind-speed",
      unit1: "kmh",
      unit2: "mph",
      value1: t("km_h"),
      value2: t("mph"),
      value3: t("kmh_full"),
      value4: t("mph_full"),
    },

    prec: {
      name: "precipitation",
      localstorage: "precipitation",
      unit1: "millimeters",
      unit2: "inches",
      value1: t("mm"),
      value2: t("inc"),
    },
  };

  for (const key in untisValueObj) {
    if (!Object.hasOwn(untisValueObj, key)) continue;

    const element = untisValueObj[key];

    if (element.name === weather) {
      if (
        localStorage.getItem(element.localstorage) === null ||
        localStorage.getItem(element.localstorage) === element.unit1
      ) {
        if (useFullInfo) {
          return element.value3;
        }
        return element.value1;
      }
      if (localStorage.getItem(element.localstorage) === element.unit2) {
        if (useFullInfo) {
          return element.value4;
        }
        return element.value2;
      }
    }
  }
}

export function setUnitsValue({ temp, wind, weather, value }) {
  const untisValueObj = {
    temp: {
      name: "temp",
      localstorage: "temperature",
      unit1: "celsius",
      unit2: "fahrenheit",
      value1: value < 10 && value > -10 ? value : Math.trunc(value),
      value2: Math.trunc(value * 1.8 + 32),
    },

    wind: {
      name: "wind",
      localstorage: "wind-speed",
      unit1: "kmh",
      unit2: "mph",
      value1: Math.trunc(value),
      value2: Math.round(value / 1.609),
    },

    prec: {
      name: "precipitation",
      localstorage: "precipitation",
      unit1: "millimeters",
      unit2: "inches",
      value1: Math.trunc(value),
      value2: Math.round(value / 25.4),
    },
  };

  for (const key in untisValueObj) {
    if (!Object.hasOwn(untisValueObj, key)) continue;

    const element = untisValueObj[key];

    if (element.name === weather) {
      if (
        localStorage.getItem(element.localstorage) === null ||
        localStorage.getItem(element.localstorage) === element.unit1
      ) {
        return element.value1;
      }
      if (localStorage.getItem(element.localstorage) === element.unit2) {
        return element.value2;
      }
    }
  }
}

export function getUvIndexCategory(value) {
  const v = Number(value);

  if (!Number.isFinite(v) || v < 0) {
    return null;
  }

  if (v < 3) return t("low");
  if (v < 6) return t("moderate");
  if (v < 8) return t("high");
  if (v < 11) return t("very_high");
  return t("extreme");
}

export function setCurrentHourlyDay() {
  const currentDate = weatherData.current.time.split("T")[0];
  const dayNumber =
    selectedHourlyForecastDay.number === ""
      ? new Date(currentDate).getDay()
      : selectedHourlyForecastDay.number;
  const dayOfWeekName = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const selectedDate = hourlyWeather[dayOfWeekName[dayNumber]][0].date;

  const dayOfWeekArr = [
    t("sunday"),
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday"),
  ];

  const dayOfWeekList = [
    hourlySundayBtnDom,
    hourlyMondayBtnDom,
    hourlyTuesdayBtnDom,
    hourlyWednesdayBtnDom,
    hourlyThursdayBtnDom,
    hourlyFridayBtnDom,
    hourlySaturdayBtnDom,
  ];

  const currentDay =
    selectedHourlyForecastDay.title === ""
      ? dayOfWeekArr[dayNumber]
      : t(selectedHourlyForecastDay.t);
  hourlyForecastChoiceTimeDom.setAttribute("datetime", selectedDate);
  hourlyForecastChoiceTimeDom.textContent = currentDay;
  hourlyForecastChoiceSpanDom.textContent = currentDay;
  hfTextInfoDom.textContent = t("hourlyListBtnText", {
    dayOfWeek: "",
  });

  for (const element of dayOfWeekList) {
    element.setAttribute("aria-current", false);
  }
  dayOfWeekList[dayNumber].setAttribute("aria-current", true);
}

export function setHourlyWeather() {
  const dayOfWeekArr = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const weatherByDay = {};

  weatherData.hourly.time.forEach((dayOfWeek, i) => {
    const date = new Date(dayOfWeek.slice(0, 10)).getDay();
    (weatherByDay[dayOfWeekArr[date]] ??= []).push({
      time: dayOfWeek.slice(11, 16),
      temperature: weatherData.hourly.temperature_2m[i],
      weatherCode: weatherData.hourly.weather_code[i],
      date: dayOfWeek.slice(0, 10),
    });
  });
  setHourlyWeatherData(weatherByDay);
}

export function getTimeType({ time }) {
  const timeNumber = +time.split(":")[0];

  if (timeNumber > 0 && timeNumber < 13) {
    return [`${timeNumber}`, "AM"];
  }

  if (timeNumber === 0) {
    return [`12`, "PM"];
  }

  if (timeNumber > 12 && timeNumber < 24) {
    return [`${timeNumber - 12}`, "PM"];
  }
}

export function setStartPosition() {
  if (localStorage.getItem("place") === null && getBrowserLang() === "ru") {
    const place = {
      country: "Russia",
      country_ru: "Россия",
      en: "Moscow",
      id: 110444,
      latitude: "55.75222000",
      longitude: "37.61556000",
      ru: "Москва",
      state: "Moscow",
      state_ru: "Москва",
      type: "city",
      type_local: "город федерального значения",
      _en: "moscow",
      _ru: "москва",
    };
    localStorage.setItem("place", JSON.stringify(place));
  }

  if (localStorage.getItem("place") === null && getBrowserLang() === "en") {
    const place = {
      country: "United Kingdom",
      country_ru: "Великобритания",
      en: "London",
      id: 135210,
      latitude: "51.50853000",
      longitude: "-0.12574000",
      ru: "Лондон",
      state: "Westminster",
      state_ru: "Вестминстер",
      type: "capital",
      type_local: null,
      _en: "london",
      _ru: "лондон",
    };
    localStorage.setItem("place", JSON.stringify(place));
  }
}

export function getFocusTargetAfterDeletion(list, index) {
  const items = [...list.querySelectorAll(".list-element")];
  return items[index] ?? items[index - 1] ?? null;
}

export function moveFocusAfterDeletion({ list, index }) {
  const nextItem = getFocusTargetAfterDeletion(list, index);
  if (nextItem) {
    nextItem.querySelector(".delete-favorites-btn")?.focus();
  } else {
    document.getElementById("close-favorites-dialog").focus();
  }
}

export function setEmptyFavoritesList() {
  if (favoritesList.length === 0) {
    emptyFavoritesListDom.classList.remove("hidden");
    favoritesListFullDom.classList.add("hidden");
  } else {
    emptyFavoritesListDom.classList.add("hidden");
    favoritesListFullDom.classList.remove("hidden");
  }
}

export function setNotFoundFavoritesList() {
  if (searchFavorites.length === 0 && searchFavoritesInputDom.value != "") {
    notFoundFavoritesListDom.classList.remove("hidden");
    favoritesListElementDom.classList.add("hidden");
  } else {
    notFoundFavoritesListDom.classList.add("hidden");
    favoritesListElementDom.classList.remove("hidden");
  }
}

export function setCityListData() {
  let cityList = [];
  for (const key in cityData) {
    if (!Object.hasOwn(cityData, key)) continue;
    const el = cityData[key];
    cityList.push({
      ...el,
      _en: el.en.toLowerCase(),
      _ru: el.ru.toLowerCase(),
    });
  }
  return cityList;
}

export function closePopuponZoom() {
  const dpr = window.devicePixelRatio;
  const scale = window.visualViewport ? window.visualViewport.scale : 1;

  if (dpr !== lastDpr || scale !== lastScale) {
    setLastDpr(dpr);
    setLastScale(scale);

    if (searchPlaceContainerDom.open) {
      searchPlaceInputDom.value = "";
      searchPlaceContainerDom.close();
    }

    if (settingListContainerDom.open) {
      settingListContainerDom.close();
    }

    if (favoritesListContainerDom.open) {
      favoritesListContainerDom.close();
    }
  }
}

export function enableLoadingState() {
  const skeletonArr = [
    skeletonTempContainerDom,
    skeletonHourlyForecastChoiceDom,
    skeletonHourlyDom,
    skeletonOtherTodayInfoDom,
    skeletonDailyForecastDom,
  ];

  const elementArr = [
    temperatureContainerDom,
    otherTodayInfoContainer,
    dailyForecastDom,
    hourlyForecastChoiceBtnDom,
    hourlyForecastListDom,
  ];
  for (const element of elementArr) {
    element.classList.add("hidden");
  }

  for (const element of skeletonArr) {
    element.classList.remove("hidden");
  }
}

export function disableLoadingState() {
  const skeletonArr = [
    skeletonTempContainerDom,
    skeletonHourlyForecastChoiceDom,
    skeletonHourlyDom,
    skeletonOtherTodayInfoDom,
    skeletonDailyForecastDom,
  ];

  const elementArr = [
    temperatureContainerDom,
    otherTodayInfoContainer,
    dailyForecastDom,
    hourlyForecastChoiceBtnDom,
    hourlyForecastListDom,
  ];

  for (const element of skeletonArr) {
    element.classList.add("hidden");
  }

  for (const element of elementArr) {
    element.classList.remove("hidden");
  }
}

export function setErrorState() {
  apiWeatherError.classList.remove("hidden");
  mainHeaderDom.classList.add("hidden");
  mainContentDom.classList.add("hidden");
  apiWeatherErrorH2Dom.textContent = t("errorConnectServerApiH2");
  apiWeatherErrorPDom.textContent = t("errorConnectServerApiP");

  alertLive.textContent = "";
  requestAnimationFrame(() => {
    alertLive.textContent = t("errorConnectServerApi");
  });

  apiWeatherErrorRetryBtnDom.querySelector("span").textContent = t("retry");
}

export function removeErrorState() {
  apiWeatherError.classList.add("hidden");
  mainHeaderDom.classList.remove("hidden");
  mainContentDom.classList.remove("hidden");
  apiWeatherErrorH2Dom.textContent = t("errorConnectServerApiH2");
  apiWeatherErrorPDom.textContent = t("errorConnectServerApiP");

  alertLive.textContent = "";

  statusLive.textContent = "";
  requestAnimationFrame(() => {
    statusLive.textContent = t("retrying");
  });

  apiWeatherErrorRetryBtnDom.querySelector("span").textContent = t("retry");
}

export function enabledLoadingTextState() {
  skeletonMainTextDom.classList.remove("hidden");
  skeletonSearchPlaceInputDom.classList.remove("hidden");
  skeletonSearchWeatherBtnDom.classList.remove("hidden");
  skeletonTempContainerTextDom.classList.remove("hidden");
  skeletonSettingBtnDom.classList.remove("hidden");
  skeletonHourlyTitleDom.classList.remove("hidden");
  skeletonDailyForecastTitleDom.classList.remove("hidden");

  for (let i = 0; i < skeletonOtherTodayBlockTextDom.length; i++) {
    const element = skeletonOtherTodayBlockTextDom[i];
    element.classList.remove("hidden");
  }

  const addElementList = [
    mainHeader,
    searchPlaceInputTextDom,
    searchWeatherBtnDom,
    skeletonTempContainerDom.querySelector("span"),
    skeletonOtherTodayBlockFeelsLikeDom,
    skeletonOtherTodayBlockHumidityDom,
    skeletonOtherTodayBlockWindDom,
    skeletonOtherTodayBlockPrecipitationDom,
    skeletonOtherTodayBlockPressureDom,
    skeletonOtherTodayBlockUVIndexDom,
    skeletonOtherTodayBlockVisibilityDom,
    settingContainerDom,
    dailyForecastTitleDom,
    hourlyForecastTitleDom,
  ];
  for (const element of addElementList) {
    element.classList.add("hidden");
  }
}

export function disabledLoadingTextState() {
  skeletonMainTextDom.classList.add("hidden");
  skeletonSearchPlaceInputDom.classList.add("hidden");
  skeletonSearchWeatherBtnDom.classList.add("hidden");
  skeletonTempContainerTextDom.classList.add("hidden");
  skeletonSettingBtnDom.classList.add("hidden");
  skeletonHourlyTitleDom.classList.add("hidden");
  skeletonDailyForecastTitleDom.classList.add("hidden");

  for (let i = 0; i < skeletonOtherTodayBlockTextDom.length; i++) {
    const element = skeletonOtherTodayBlockTextDom[i];
    element.classList.add("hidden");
  }
  const removeElementList = [
    mainHeader,
    searchPlaceInputTextDom,
    searchWeatherBtnDom,
    skeletonTempContainerDom.querySelector("span"),
    skeletonOtherTodayBlockFeelsLikeDom,
    skeletonOtherTodayBlockHumidityDom,
    skeletonOtherTodayBlockWindDom,
    skeletonOtherTodayBlockPrecipitationDom,
    skeletonOtherTodayBlockPressureDom,
    skeletonOtherTodayBlockUVIndexDom,
    skeletonOtherTodayBlockVisibilityDom,
    settingContainerDom,
    dailyForecastTitleDom,
    hourlyForecastTitleDom,
  ];
  for (const element of removeElementList) {
    if (element === dailyForecastTitleDom) {
    }
    element.classList.remove("hidden");
    if (element === dailyForecastTitleDom) {
    }
  }
}
