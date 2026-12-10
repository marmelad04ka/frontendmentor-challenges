import { locales } from "./locales.js";
import {
  settingTextBtnDom,
  settingMainMenuUnitsTextSpanDom,
  settingMainMenuLanguageTextSpanDom,
  settingListContainerVisualuHiddenTextDom,
  dialogHeaderPTextDom,
  closeSettingDialogMainAriaLabelDom,
  themeSettingTextDom,
  lightThemeSwitchTextBtnDom,
  darkThemeSwitchTextBtnDom,
  favoritesTitleTextDom,
  closeFavoritesDialogTextBtnDom,
  searchCityFavoritesPlchTextDom,
  settingSecondMenuHeaderTextDom,
  switchToImperialBtnDom,
  settingLanguageScreenUlDom,
  mainHeader,
  searchWeatherBtnDom,
  temperatureIconValueImgDom,
  hourlyMondayBtnDom,
  hourlyTuesdayBtnDom,
  hourlyWednesdayBtnDom,
  hourlyThursdayBtnDom,
  hourlyFridayBtnDom,
  hourlySaturdayBtnDom,
  hourlySundayBtnDom,
  hourlyForecastTitleDom,
  apiWeatherErrorH2Dom,
  apiWeatherErrorPDom,
  apiWeatherErrorRetryBtnDom,
  skeletonOtherTodayBlockFeelsLikeDom,
  skeletonOtherTodayBlockHumidityDom,
  skeletonOtherTodayBlockWindDom,
  skeletonOtherTodayBlockPrecipitationDom,
  skeletonOtherTodayBlockPressureDom,
  skeletonOtherTodayBlockUVIndexDom,
  skeletonOtherTodayBlockVisibilityDom,
  skeletonOtherTodayInfoDom,
  skeletonTempContainerDom,
  logoTitleDom,
  findMeBtnDom,
  favoritesButtonDom,
  emptyFavoritesTextDom,
  inputContainerFavoritesDom,
  notFoundTextDom,
  settingTitleDom,
  backBtnDom,
  closeSettingDialogSecondDom,
  searchPlaceInputFullDom,
  searchPlaceInputDom,
  searchPlaceContainerDom,
  searchPlaceHeaderDom,
  searchPlaceHeaderInputDom,
  cancelBtnDom,
  searchPlaceEmptyStateDom,
  searchPlaceNoResultDom,
  addFavoritesBtnDom,
  dailyForecastTitleDom,
  skeletonDailyForecastDom,
  skeletonHourlyForecastChoiceDom,
  skeletonHourlyDom,
} from "../constant/dom-elements.js";
import {
  getBrowserLang,
  setWeatherIconText,
  setCurrentHourlyDay,
  setTodayInfo,
} from "../utils/utils.js";

export function getCurrentLang() {
  const SUPPORTED = ["en", "ru"];

  const localStorageLang = localStorage.getItem("language");

  const browserLang = getBrowserLang();

  if (localStorageLang !== null) {
    return localStorageLang;
  }

  if (browserLang && SUPPORTED.includes(browserLang)) {
    return browserLang;
  }
  return "en";
}

export function t(key, params = {}) {
  let str = locales[getCurrentLang()]?.[key] ?? key;
  if (typeof str !== "string") return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => params[k] ?? `{${k}}`);
}

export function setStaticText() {
  const localStorageLang = localStorage.getItem("language");

  const browserLang = getBrowserLang();

  if (localStorageLang === "ru") {
    document.documentElement.style.setProperty(
      "--main-font",
      "'Onest', sans-serif",
    );
  }

  if (localStorageLang === "en" || browserLang === "en") {
    document.documentElement.style.setProperty(
      "--main-font",
      "'DM Sans', sans-serif",
    );
  }
  document.documentElement.lang = localStorage.getItem("language");
  settingTextBtnDom.textContent = t("setting");
  settingListContainerVisualuHiddenTextDom.textContent = t("setting");
  dialogHeaderPTextDom.textContent = t("setting");
  themeSettingTextDom.textContent = t("theme");
  lightThemeSwitchTextBtnDom.textContent = t("light");
  darkThemeSwitchTextBtnDom.textContent = t("dark");
  closeSettingDialogMainAriaLabelDom.setAttribute("aria-label", t("close"));
  settingMainMenuUnitsTextSpanDom.textContent = t("units");
  settingMainMenuLanguageTextSpanDom.textContent = t("choise_language");
  favoritesTitleTextDom.textContent = t("favorites");
  closeFavoritesDialogTextBtnDom.setAttribute("aria-label", t("close"));
  searchCityFavoritesPlchTextDom.placeholder = t("search_favorites");
  settingSecondMenuHeaderTextDom.textContent = t("language");
  switchToImperialBtnDom.textContent = t("switch_to_imperial");
  mainHeader.textContent = t("main_heading");
  searchWeatherBtnDom.textContent = t("search");
  hourlyForecastTitleDom.textContent = t("hourly_forecast");

  setTodayInfo();
  temperatureIconValueImgDom.setAttribute(
    "alt",
    setWeatherIconText({ weatherCodeDaily: false }),
  );
  hourlyMondayBtnDom.textContent = t("monday");
  hourlyMondayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("monday") }),
  );
  hourlyTuesdayBtnDom.textContent = t("tuesday");
  hourlyTuesdayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("tuesday") }),
  );
  hourlyWednesdayBtnDom.textContent = t("wednesday");
  hourlyWednesdayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("wednesday") }),
  );
  hourlyThursdayBtnDom.textContent = t("thursday");
  hourlyThursdayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("thursday") }),
  );
  hourlyFridayBtnDom.textContent = t("friday");
  hourlyFridayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("friday") }),
  );
  hourlySaturdayBtnDom.textContent = t("saturday");
  hourlySaturdayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("saturday") }),
  );
  hourlySundayBtnDom.textContent = t("sunday");
  hourlySundayBtnDom.setAttribute(
    "aria-label",
    t("hourlyListBtnText", { dayOfWeek: t("sunday") }),
  );

  setCurrentHourlyDay();

  apiWeatherErrorH2Dom.textContent = t("errorConnectServerApiH2");
  apiWeatherErrorPDom.textContent = t("errorConnectServerApiP");
  apiWeatherErrorRetryBtnDom.querySelector("span").textContent = t("retry");
  skeletonOtherTodayBlockFeelsLikeDom.textContent = t("feels_like");
  skeletonOtherTodayBlockHumidityDom.textContent = t("humidity");
  skeletonOtherTodayBlockWindDom.textContent = t("wind");
  skeletonOtherTodayBlockPrecipitationDom.textContent = t("precipitation");
  skeletonOtherTodayBlockPressureDom.textContent = t("pressure");
  skeletonOtherTodayBlockUVIndexDom.textContent = t("uv_index");
  skeletonOtherTodayBlockVisibilityDom.textContent = t("visibility");
  skeletonOtherTodayInfoDom.querySelector(".fl").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".hm").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".w").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".pp").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".ps").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".uv").textContent = t("loading");
  skeletonOtherTodayInfoDom.querySelector(".vs").textContent = t("loading");
  logoTitleDom.textContent = t("weather");
  findMeBtnDom.setAttribute("aria-label", t("find_me"));
  favoritesButtonDom.setAttribute("aria-label", t("favorites"));
  emptyFavoritesTextDom.textContent = t("empty_favorites_list_info");
  inputContainerFavoritesDom.querySelector("label").textContent = t(
    "search_city_favorites",
  );
  notFoundTextDom.textContent = t("nothing_found");
  settingTitleDom.textContent = t("setting");
  backBtnDom.setAttribute("aria-label", t("back"));
  closeSettingDialogSecondDom.setAttribute("aria-label", t("close"));
  settingLanguageScreenUlDom.setAttribute("aria-label", t("language"));
  searchPlaceInputFullDom.querySelector("label").textContent =
    t("search_place");
  searchPlaceInputDom.placeholder = t("search_place");
  searchPlaceContainerDom.setAttribute("aria-label", t("search_place"));
  searchPlaceHeaderDom.querySelector("label").textContent = t("search_city");
  searchPlaceHeaderInputDom.placeholder = t("search_city") + "...";
  cancelBtnDom.textContent = t("close");
  searchPlaceEmptyStateDom.textContent = t("search_place_empty_state");
  searchPlaceNoResultDom.textContent = t("search_place_no_result");
  searchWeatherBtnDom.setAttribute(
    "aria-label",
    t("search_weather_for_selected_place"),
  );
  addFavoritesBtnDom.setAttribute("aria-label", t("add_to_favorites"));
  dailyForecastTitleDom.textContent = t("daily_forecast");
  skeletonDailyForecastDom.querySelector("span").textContent = t(
    "loading_daily_forecast",
  );
  skeletonHourlyForecastChoiceDom.querySelector(
    ".visually-hidden",
  ).textContent = t("loading");
  skeletonHourlyDom.querySelector(".visually-hidden").textContent = t(
    "loading_hourly_forecast",
  );
}

export function setDynammicText() {
  const dynamicTextObj = {
    eng_btn: {
      id: "eng-btn",
      t: "english",
    },
    ru_btn: {
      id: "ru-btn",
      t: "russian",
    },
    celsius: {
      id: "celsius",
      t: "celsius",
    },
    fahrenheit: {
      id: "fahrenheit",
      t: "fahrenheit",
    },
    kmh: {
      id: "kmh",
      t: "km_h",
    },
    mph: {
      id: "mph",
      t: "mph",
    },
    millimeters: {
      id: "millimeters",
      t: "millimeters",
    },
    inches: {
      id: "inches",
      t: "inches",
    },
  };

  for (const key in dynamicTextObj) {
    if (!Object.hasOwn(dynamicTextObj, key)) continue;

    const element = dynamicTextObj[key];

    document.getElementById(element.id).querySelector("span").textContent = t(
      element.t,
    );
  }
  document.getElementById("temp-label").textContent = t("temperature");
  document.getElementById("wind-speed-label").textContent = t("wind_speed");
  document.getElementById("precipitation-label").textContent =
    t("precipitation");
}

export function setSkeletonText() {
  const localStorageLang = localStorage.getItem("language");

  const browserLang = getBrowserLang();

  if (localStorageLang === "ru") {
    document.documentElement.style.setProperty(
      "--main-font",
      "'Onest', sans-serif",
    );
  }

  if (localStorageLang === "en" || browserLang === "en") {
    document.documentElement.style.setProperty(
      "--main-font",
      "'DM Sans', sans-serif",
    );
  }
  mainHeader.textContent = t("main_heading");
  searchWeatherBtnDom.textContent = t("search");
  skeletonOtherTodayBlockFeelsLikeDom.textContent = t("feels_like");
  skeletonOtherTodayBlockHumidityDom.textContent = t("humidity");
  skeletonOtherTodayBlockWindDom.textContent = t("wind");
  skeletonOtherTodayBlockPrecipitationDom.textContent = t("precipitation");
  skeletonOtherTodayBlockPressureDom.textContent = t("pressure");
  skeletonOtherTodayBlockUVIndexDom.textContent = t("uv_index");
  skeletonOtherTodayBlockVisibilityDom.textContent = t("visibility");
  skeletonTempContainerDom.querySelector("span").textContent =
    t("loading") + "...";
  settingTextBtnDom.textContent = t("setting");
  hourlyForecastTitleDom.textContent = t("hourly_forecast");
  searchPlaceInputDom.placeholder = t("search_place");
  dailyForecastTitleDom.textContent = t("daily_forecast");
}
