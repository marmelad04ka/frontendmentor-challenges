import {
  favoritesButtonDom,
  settingButtonDom,
  settingListContainerDom,
  closeDialogButtonsDom,
  favoritesListContainerDom,
  settingMainMenuItemDom,
  settingSecondScreenDom,
  settingMainScreenDom,
  settingUnitsScreenDom,
  settingLanguageScreenDom,
  settingSecondMenuHeaderTextDom,
  backBtnDom,
  settingLanguageScreenUlDom,
  settingMainMenuUnitsTextBtnDom,
  settingMainMenuLanguageTextBtnDom,
  searchPlaceListDom,
  searchPlaceContainerDom,
  searchWeatherBtnDom,
  searchPlaceInputDom,
  cancelBtnDom,
  hourlyForecastChoiceBtnDom,
  dayOfWeekListDom,
  hourlyForecastChoiceTimeDom,
  hourlyForecastChoiceSpanDom,
  hourlySundayBtnDom,
  hourlyMondayBtnDom,
  hourlyTuesdayBtnDom,
  hourlyWednesdayBtnDom,
  hourlyThursdayBtnDom,
  hourlyFridayBtnDom,
  hourlySaturdayBtnDom,
  findMeBtnDom,
  addFavoritesBtnDom,
  favoritesListElementDom,
  favoritesListAllElementDom,
  searchFavoritesInputDom,
  emptyFavoritesListDom,
  favoritesListFullDom,
  notFoundFavoritesListDom,
  retryBtnDom,
  statusLive,
  switchToImperialBtnDom,
  lightThemeSwitchTextBtnDom,
  darkThemeSwitchTextBtnDom,
} from "../constant/dom-elements.js";

import {
  setStaticText,
  setDynammicText,
  getCurrentLang,
  t,
} from "../locales/i18n.js";

import {
  settingMenuChoise,
  setSettingMenuChoise,
  citySearchList,
  setCurrentLocation,
  currentLocation,
  setWeatherData,
  setSelectedHourlyForecastDay,
  selectedHourlyForecastDay,
  hourlyWeather,
  favoritesList,
  setFavoritesList,
  cityData,
  weatherData,
  setSearchFavorites,
  searchFavorites,
} from "../../config/init-state.js";

import {
  getWeather,
  getCurrentPosition,
  fetchGeoLocation,
} from "../utils/geo.js";

import {
  setTodayPlace,
  setTodayTime,
  setTodayInfo,
  setTodayTemperature,
  setHourlyWeather,
  moveFocusAfterDeletion,
  setEmptyFavoritesList,
  setNotFoundFavoritesList,
  enableLoadingState,
  disableLoadingState,
  setErrorState,
  removeErrorState,
} from "../utils/utils.js";
import {
  renderOtherTodayWeather,
  renderDailyForecastWeather,
  renderHourlyForecastWeather,
  renderFavoritesList,
} from "../utils/html-generator.js";
import { setTheme } from "../utils/theme.js";

const settinListsHidden = [
  settingSecondScreenDom,
  settingUnitsScreenDom,
  settingLanguageScreenDom,
];

export function initButtons() {
  initSettingButton();
  closeDialog();
  initSettingMainMenuButtons();
  initBackButton();
  initSettingLanguageBtn();
  initSettingUnitsBtn();
  initFavoritesBtn();
  initChoicePlaceBtn();
  initSearchBtn();
  initCancelBtn();
  initHourlyForecastChoiceBtn();
  initHourlyForecastListBtn();
  initFindMeBtn();
  initAddFavoritesBtn();
  initFavoritesElementBtns();
  initRetryBtn();
  initSwitchToImperialBtn();
  initThemeBtns();

  document.addEventListener("click", function (event) {
    if (
      !hourlyForecastChoiceBtnDom.contains(event.target) &&
      !dayOfWeekListDom.contains(event.target)
    ) {
      hourlyForecastChoiceBtnDom.setAttribute("aria-expanded", false);
      dayOfWeekListDom.classList.add("hidden");
      hourlyForecastChoiceBtnDom
        .querySelector(".dropdown-img")
        .classList.remove("coup");
    }

    if (
      settingListContainerDom.open &&
      !settingListContainerDom.contains(event.target) &&
      !settingButtonDom.contains(event.target)
    ) {
      settingListContainerDom.close();
    }

    const btn = event.target.closest(".delete-favorites-btn");
    if (
      favoritesListContainerDom.open &&
      !favoritesListContainerDom.contains(event.target) &&
      !favoritesButtonDom.contains(event.target) &&
      !btn
    ) {
      favoritesListContainerDom.close();
    }
  });
  document.addEventListener("scroll", function (event) {
    if (
      !hourlyForecastChoiceBtnDom.contains(event.target) &&
      !dayOfWeekListDom.contains(event.target)
    ) {
      hourlyForecastChoiceBtnDom.setAttribute("aria-expanded", false);
      dayOfWeekListDom.classList.add("hidden");
      hourlyForecastChoiceBtnDom
        .querySelector(".dropdown-img")
        .classList.remove("coup");
    }

    if (
      settingListContainerDom.open &&
      !settingListContainerDom.contains(event.target) &&
      !settingButtonDom.contains(event.target)
    ) {
      settingListContainerDom.close();
    }
    if (
      favoritesListContainerDom.open &&
      !favoritesListContainerDom.contains(event.target) &&
      !favoritesButtonDom.contains(event.target)
    ) {
      favoritesListContainerDom.close();
    }
  });
}

function initFavoritesBtn() {
  favoritesButtonDom.addEventListener("click", () => {
    let isDesktop = matchMedia("(min-width: 1199px)").matches;
    if (favoritesListContainerDom.open) {
      favoritesListContainerDom.close();
    } else {
      if (isDesktop) {
        favoritesListContainerDom.show();
        favoritesListContainerDom.classList.remove("favorites-sheet");
        favoritesListContainerDom.classList.add("favorites-popover");
        favoritesListContainerDom.removeAttribute("aria-modal");
      } else {
        favoritesListContainerDom.showModal();
        favoritesListContainerDom.classList.remove("favorites-popover");
        favoritesListContainerDom.classList.add("favorites-sheet");
      }
    }
    favoritesButtonDom.setAttribute("aria-expanded", "true");
    setSearchFavorites([]);
    searchFavoritesInputDom.value = "";
    searchFavoritesInputDom.textContent = "";
    renderFavoritesList();

    setEmptyFavoritesList();
    setNotFoundFavoritesList();
  });
}

function initSettingButton() {
  settingButtonDom.addEventListener("click", () => {
    let isDesktop = matchMedia("(min-width: 1199px)").matches;
    if (settingListContainerDom.open) {
      settingListContainerDom.close();
    } else {
      if (isDesktop) {
        settingListContainerDom.show();
        settingListContainerDom.classList.remove("setting-sheet");
        settingListContainerDom.classList.add("setting-popover");
        settingListContainerDom.removeAttribute("aria-modal");
      } else {
        settingListContainerDom.showModal();
        settingListContainerDom.classList.add("setting-sheet");
      }
      settingButtonDom.setAttribute("aria-expanded", "true");
      settingButtonDom.querySelector(".dropdown-img").classList.add("coup");

      setMainScreenSetting();
    }
  });
}

function initBackButton() {
  backBtnDom.addEventListener("click", () => {
    setMainScreenSetting();
    if (settingMenuChoise === "units") {
      settingMainMenuUnitsTextBtnDom.focus();
    }

    if (settingMenuChoise === "lang") {
      settingMainMenuLanguageTextBtnDom.focus();
    }
  });
}

function initSettingMainMenuButtons() {
  for (const element of settingMainMenuItemDom) {
    element.addEventListener("click", () => {
      settingMainScreenDom.classList.add("hidden");
      settingSecondScreenDom.classList.remove("hidden");

      if (element.id === "open-units-button") {
        settingUnitsScreenDom.classList.remove("hidden");
        settingSecondMenuHeaderTextDom.textContent = t("units");
        backBtnDom.focus();
        setSettingMenuChoise("units");
      }

      if (element.id === "open-language-button") {
        settingLanguageScreenDom.classList.remove("hidden");
        settingSecondMenuHeaderTextDom.textContent = t("language");
        backBtnDom.focus();
        setSettingMenuChoise("lang");
      }
    });
  }
}

function closeDialog() {
  const dialogList = [favoritesListContainerDom, settingListContainerDom];

  for (let i = 0; i < closeDialogButtonsDom.length; i++) {
    const element = closeDialogButtonsDom[i];
    element.addEventListener("click", () => {
      if (
        element.id === "close-setting-dialog-main" ||
        element.id === "close-setting-dialog-second"
      ) {
        settingListContainerDom.close();
      }

      if (element.id === "close-favorites-dialog") {
        favoritesListContainerDom.close();
      }
    });
  }

  for (const element of dialogList) {
    element.addEventListener("click", (event) => {
      if (event.target === element) {
        element.close();
      }
    });
  }

  settingListContainerDom.addEventListener("close", () => {
    settingButtonDom.querySelector(".dropdown-img").classList.remove("coup");
    settingButtonDom.setAttribute("aria-expanded", "false");
  });

  favoritesListContainerDom.addEventListener("close", () => {
    favoritesButtonDom.setAttribute("aria-expanded", "false");
  });
}

function initSettingLanguageBtn() {
  settingLanguageScreenUlDom.addEventListener("click", (event) => {
    const engBtn = document.getElementById("eng-btn");
    const ruBtn = document.getElementById("ru-btn");
    const btnList = [engBtn, ruBtn];

    const btn = event.target.closest("button");
    if (!btn) return;

    if (btn.id === "eng-btn") {
      setActiveChoiseSetting({
        array: btnList,
        offBtn: [engBtn],
      });
      localStorage.setItem("language", "en");
      setStaticText();
      setDynammicText();
    }

    if (btn.id === "ru-btn") {
      setActiveChoiseSetting({
        array: btnList,
        offBtn: [ruBtn],
      });
      localStorage.setItem("language", "ru");
      setStaticText();
      setDynammicText();
    }

    renderOtherTodayWeather();
    renderDailyForecastWeather();
    renderFavoritesList();
  });
}

function initSettingUnitsBtn() {
  settingUnitsScreenDom.addEventListener("click", (event) => {
    const celsiusBtn = document.getElementById("celsius");
    const fahrenheitBtn = document.getElementById("fahrenheit");
    const kmhBtn = document.getElementById("kmh");
    const mphBtn = document.getElementById("mph");
    const millimetersBtn = document.getElementById("millimeters");
    const inchesBtn = document.getElementById("inches");

    const tempBtnList = [celsiusBtn, fahrenheitBtn];
    const windSpeedBtnList = [kmhBtn, mphBtn];
    const precipitationBtnList = [millimetersBtn, inchesBtn];

    const btn = event.target.closest("button");
    if (!btn) return;

    const settingBtn = {
      celsius: {
        activeBtn: celsiusBtn,
        btnList: [celsiusBtn, fahrenheitBtn],
        lsKey: "temperature",
        lsValue: "celsius",
      },
      fahrenheit: {
        activeBtn: fahrenheitBtn,
        btnList: [celsiusBtn, fahrenheitBtn],
        lsKey: "temperature",
        lsValue: "fahrenheit",
      },
      kmh: {
        activeBtn: kmhBtn,
        btnList: [kmhBtn, mphBtn],
        lsKey: "wind-speed",
        lsValue: "kmh",
      },
      mph: {
        activeBtn: mphBtn,
        btnList: [kmhBtn, mphBtn],
        lsKey: "wind-speed",
        lsValue: "mph",
      },
      millimeters: {
        activeBtn: millimetersBtn,
        btnList: [millimetersBtn, inchesBtn],
        lsKey: "precipitation",
        lsValue: "millimeters",
      },
      inches: {
        activeBtn: inchesBtn,
        btnList: [millimetersBtn, inchesBtn],
        lsKey: "precipitation",
        lsValue: "inches",
      },
    };

    const config = settingBtn[btn.id];
    if (config) {
      setActiveChoiseSetting({
        array: config.btnList,
        offBtn: [config.activeBtn],
      });
      if (localStorage.getItem("temperature") === config.lsValue) {
      } else {
        localStorage.setItem(config.lsKey, config.lsValue);
        setTodayTemperature();
      }
      renderOtherTodayWeather();
      renderDailyForecastWeather();
      renderHourlyForecastWeather();
    }
  });
}

function initChoicePlaceBtn() {
  searchPlaceListDom.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    for (const key in citySearchList) {
      if (!Object.hasOwn(citySearchList, key)) continue;

      const element = citySearchList[key];

      if (element.id.toString() === btn.id) {
        setCurrentLocation(element);
        searchPlaceContainerDom.close();
        searchWeatherBtnDom.focus();
        if (getCurrentLang() === "ru") {
          searchPlaceInputDom.value = `${element.ru}, ${element.country_ru}`;
        }
        if (getCurrentLang() === "en") {
          searchPlaceInputDom.value = `${element.en}, ${element.country}`;
        }
        localStorage.setItem("searchPlace", JSON.stringify(element));

        searchPlaceInputDom.setAttribute("aria-expanded", "false");
        return;
      }
    }
  });
}

function initSearchBtn() {
  searchWeatherBtnDom.addEventListener("click", async () => {
    if (searchPlaceInputDom.value === "" || searchPlaceContainerDom.open) {
      return;
    }
    try {
      enableLoadingState();
      const element = JSON.parse(localStorage.getItem("searchPlace"));
      localStorage.setItem("lat", element.latitude);
      localStorage.setItem("lon", element.longitude);
      localStorage.setItem("place", JSON.stringify(element));
      const weather = await getWeather();
      setWeatherData(weather);
      searchPlaceInputDom.value = "";
      localStorage.setItem("weatherData", JSON.stringify(weatherData));
      setTodayInfo();
      setHourlyWeather();
      renderOtherTodayWeather();
      renderDailyForecastWeather();
      renderHourlyForecastWeather();

      addFavoritesBtnDom.classList.remove("is-favorite-item");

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
      const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
      await minDelay;
      disableLoadingState();
    } catch (err) {
      const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
      await minDelay;
      disableLoadingState();
      setErrorState();
    }
  });
}

function initCancelBtn() {
  cancelBtnDom.addEventListener("click", () => {
    searchPlaceContainerDom.close();

    searchPlaceInputDom.focus();
    searchPlaceInputDom.setAttribute("aria-expanded", "false");
    searchPlaceInputDom.value = "";
  });
}

function initHourlyForecastChoiceBtn() {
  hourlyForecastChoiceBtnDom.addEventListener("click", () => {
    if (Array.from(dayOfWeekListDom.classList).includes("hidden")) {
      hourlyForecastChoiceBtnDom.setAttribute("aria-expanded", true);
      dayOfWeekListDom.classList.remove("hidden");
      hourlyForecastChoiceBtnDom
        .querySelector(".dropdown-img")
        .classList.add("coup");
      document.getElementById("hourly-monday").focus();
    } else {
      hourlyForecastChoiceBtnDom.setAttribute("aria-expanded", false);
      dayOfWeekListDom.classList.add("hidden");
      hourlyForecastChoiceBtnDom
        .querySelector(".dropdown-img")
        .classList.remove("coup");
    }
  });
}

function initHourlyForecastListBtn() {
  dayOfWeekListDom.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    const dayOfWeekList = [
      hourlySundayBtnDom,
      hourlyMondayBtnDom,
      hourlyTuesdayBtnDom,
      hourlyWednesdayBtnDom,
      hourlyThursdayBtnDom,
      hourlyFridayBtnDom,
      hourlySaturdayBtnDom,
    ];

    for (const element of dayOfWeekList) {
      element.setAttribute("aria-current", false);
    }

    const hourlyObj = {
      monday: {
        id: "monday",
        title: t("monday"),
        t: "monday",
        btn: hourlyMondayBtnDom,
        number: 1,
      },
      tuesday: {
        id: "tuesday",
        title: t("tuesday"),
        t: "tuesday",
        btn: hourlyTuesdayBtnDom,
        number: 2,
      },
      wednesday: {
        id: "wednesday",
        title: t("wednesday"),
        t: "wednesday",
        btn: hourlyWednesdayBtnDom,
        number: 3,
      },
      thursday: {
        id: "thursday",
        title: t("thursday"),
        t: "thursday",
        btn: hourlyThursdayBtnDom,
        number: 4,
      },
      friday: {
        id: "friday",
        title: t("friday"),
        t: "friday",
        btn: hourlyFridayBtnDom,
        number: 5,
      },
      saturday: {
        id: "saturday",
        title: t("saturday"),
        t: "saturday",
        btn: hourlySaturdayBtnDom,
        number: 6,
      },
      sunday: {
        id: "sunday",
        title: t("sunday"),
        t: "sunday",
        btn: hourlySundayBtnDom,
        number: 0,
      },
    };

    const config = hourlyObj[btn.id.split("-")[1]];

    if (config) {
      hourlyForecastChoiceTimeDom.textContent = config.title;
      hourlyForecastChoiceSpanDom.textContent = config.title;
      hourlyForecastChoiceTimeDom.setAttribute(
        "datetime",
        hourlyWeather[config.id][0].date,
      );
      config.btn.setAttribute("aria-current", true);
      setSelectedHourlyForecastDay({
        id: config.id,
        title: config.title,
        t: config.t,
        number: config.number,
      });

      hourlyForecastChoiceBtnDom.setAttribute("aria-expanded", false);
      dayOfWeekListDom.classList.add("hidden");
      renderHourlyForecastWeather();
    }

    hourlyForecastChoiceBtnDom
      .querySelector(".dropdown-img")
      .classList.remove("coup");
    hourlyForecastChoiceBtnDom.focus();
  });
}

function initFindMeBtn() {
  findMeBtnDom.addEventListener("click", async () => {
    try {
      enableLoadingState();
      const position = await getCurrentPosition();
      const latitude = String(position.coords.latitude);
      const longitude = String(position.coords.longitude);
      const placeRu = await fetchGeoLocation({
        latitude: latitude,
        longitude: longitude,
        lang: "ru",
      });

      const placeEn = await fetchGeoLocation({
        latitude: latitude,
        longitude: longitude,
        lang: "en",
      });

      const placeObj = {
        country: placeEn.address.country,
        country_ru: placeRu.address.country,
        en:
          placeEn.address.city ||
          placeEn.address.town ||
          placeEn.address.village ||
          placeEn.address.hamlet ||
          placeEn.address.municipality,
        latitude: latitude,
        longitude: longitude,
        ru:
          placeRu.address.city ||
          placeRu.address.town ||
          placeRu.address.village ||
          placeRu.address.hamlet ||
          placeRu.address.municipality,
        state:
          placeEn.address.city ||
          placeEn.address.town ||
          placeEn.address.village ||
          placeEn.address.hamlet ||
          placeEn.address.municipality,
        state_ru:
          placeRu.address.city ||
          placeRu.address.town ||
          placeRu.address.village ||
          placeRu.address.hamlet ||
          placeRu.address.municipality,
        type: "city",
      };

      setCurrentLocation(placeObj);
      localStorage.setItem("lat", latitude);
      localStorage.setItem("lon", longitude);
      localStorage.setItem("place", JSON.stringify(placeObj));
      try {
        const weather = await getWeather();
        setWeatherData(weather);
        localStorage.setItem("weatherData", JSON.stringify(weatherData));
        setTodayInfo();
        setHourlyWeather();
        renderOtherTodayWeather();
        renderDailyForecastWeather();
        renderHourlyForecastWeather();
        const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
        await minDelay;
        disableLoadingState();
      } catch (err) {
        const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
        await minDelay;
        disableLoadingState();
        setErrorState();
      }
    } catch (error) {
      const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
      await minDelay;
      disableLoadingState();
    }
  });
}

function initAddFavoritesBtn() {
  addFavoritesBtnDom.addEventListener("click", () => {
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
        favorites.splice(i, 1);
        localStorage.setItem("favoritesList", JSON.stringify(favorites));
        addFavoritesBtnDom.classList.remove("is-favorite-item");
        renderFavoritesList();
        return;
      }
    }
    favorites.push(place);
    localStorage.setItem("favoritesList", JSON.stringify(favorites));
    addFavoritesBtnDom.classList.add("is-favorite-item");
    renderFavoritesList();
  });
}

function initFavoritesElementBtns() {
  favoritesListElementDom.addEventListener("click", async (event) => {
    const isDesktop = matchMedia("(min-width: 1199px)").matches;
    const favoritesElement = event.target.closest(".list-element");
    const btn = event.target.closest(".place-favorite-btn");
    const deleteBtn = event.target.closest(".delete-favorites-btn");

    if (!btn || deleteBtn) return;

    for (const key in favoritesList) {
      if (!Object.hasOwn(favoritesList, key)) continue;

      const element = favoritesList[key];

      if (
        element.latitude === favoritesElement.dataset.lat &&
        element.longitude === favoritesElement.dataset.lon
      ) {
        try {
          localStorage.setItem("lat", element.latitude);
          localStorage.setItem("lon", element.longitude);
          localStorage.setItem("place", JSON.stringify(element));
          enableLoadingState();
          const weather = await getWeather();
          setWeatherData(weather);
          setTodayInfo();
          setHourlyWeather();
          renderOtherTodayWeather();
          renderDailyForecastWeather();
          renderHourlyForecastWeather();
          favoritesListContainerDom.close();
          const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
          await minDelay;
          disableLoadingState();
        } catch (err) {
          const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
          await minDelay;
          disableLoadingState();
          setErrorState();
        }
        break;
      }
    }
  });

  favoritesListElementDom.addEventListener("click", (event) => {
    const isDesktop = matchMedia("(min-width: 1199px)").matches;
    const favoritesElement = event.target.closest(".list-element");
    const btn = event.target.closest(".delete-favorites-btn");

    if (!btn) return;

    const list = favoritesListElementDom.closest(".favorites-list-element");
    const items = [...list.querySelectorAll(".list-element")];
    const index = items.indexOf(favoritesElement);

    let favorites;
    if (searchFavorites.length === 0 && searchFavoritesInputDom.value === "") {
      favorites = favoritesList;
    } else {
      favorites = searchFavorites;
    }
    const raw = localStorage.getItem("place");
    const place = JSON.parse(raw);

    for (let i = 0; i < favorites.length; i++) {
      const element = favorites[i];

      if (
        element.latitude === favoritesElement.dataset.lat &&
        element.longitude === favoritesElement.dataset.lon
      ) {
        if (searchFavorites.length === 0) {
          favorites.splice(i, 1);
          localStorage.setItem("favoritesList", JSON.stringify(favorites));
        } else {
          favorites.splice(i, 1);
          setSearchFavorites(favorites);
          for (let i = 0; i < favoritesList.length; i++) {
            const element1 = favoritesList[i];
            if (
              element1.latitude === element.latitude &&
              element1.longitude === element.longitude
            ) {
              favoritesList.splice(i, 1);
              localStorage.setItem(
                "favoritesList",
                JSON.stringify(favoritesList),
              );
              setFavoritesList(
                JSON.parse(localStorage.getItem("favoritesList")),
              );
              break;
            }
          }
        }
        renderFavoritesList();
        if (
          (place.country === element.country ||
            place.country_ru === element.country_ru) &&
          (place.ru === element.ru || place.en === element.en)
        ) {
          addFavoritesBtnDom.classList.remove("is-favorite-item");
        }
        break;
      }
    }

    const stillThere = list.querySelector(
      `.list-element[data-lat="${CSS.escape(favoritesElement.dataset.lat)}"]`,
    );

    if (!stillThere) {
      moveFocusAfterDeletion({
        list: list,
        index: index,
      });
    }

    setEmptyFavoritesList();

    setNotFoundFavoritesList();
  });
}

function initRetryBtn() {
  retryBtnDom.addEventListener("click", async () => {
    try {
      removeErrorState();
      enableLoadingState();
      const weather = await getWeather();
      setWeatherData(weather);
      searchPlaceInputDom.value = "";
      localStorage.setItem("weatherData", JSON.stringify(weatherData));
      setTodayInfo();
      setHourlyWeather();
      renderOtherTodayWeather();
      renderDailyForecastWeather();
      renderHourlyForecastWeather();

      addFavoritesBtnDom.classList.remove("is-favorite-item");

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
      const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
      await minDelay;
      statusLive.textContent = "";
      disableLoadingState();
    } catch (err) {
      const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
      await minDelay;
      disableLoadingState();
      setErrorState();
    }
  });
}

function initSwitchToImperialBtn() {
  switchToImperialBtnDom.addEventListener("click", () => {
    const celsiusBtn = document.getElementById("celsius");
    const fahrenheitBtn = document.getElementById("fahrenheit");
    const kmhBtn = document.getElementById("kmh");
    const mphBtn = document.getElementById("mph");
    const millimetersBtn = document.getElementById("millimeters");
    const inchesBtn = document.getElementById("inches");

    const btnList = [
      celsiusBtn,
      fahrenheitBtn,
      kmhBtn,
      mphBtn,
      millimetersBtn,
      inchesBtn,
    ];
    const imperialList = [fahrenheitBtn, mphBtn, inchesBtn];

    setActiveChoiseSetting({ array: btnList, offBtn: imperialList });

    localStorage.setItem("temperature", "fahrenheit");
    localStorage.setItem("wind-speed", "mph");
    localStorage.setItem("precipitation", "inches");

    setTodayTemperature();
    renderOtherTodayWeather();
    renderDailyForecastWeather();
    renderHourlyForecastWeather();
  });
}

function initThemeBtns() {
  lightThemeSwitchTextBtnDom.addEventListener("click", () => {
    setTheme("light");
  });

  darkThemeSwitchTextBtnDom.addEventListener("click", () => {
    setTheme("dark");
  });
}

function setMainScreenSetting() {
  for (const element of settinListsHidden) {
    element.classList.add("hidden");
  }

  settingMainScreenDom.classList.remove("hidden");
}

function setActiveChoiseSetting({ array, offBtn }) {
  for (const element of array) {
    element.classList.remove("active-setting-item");
    element.querySelector("svg").classList.add("hidden");
    element.setAttribute("aria-checked", false);
  }

  for (const element of offBtn) {
    element.classList.add("active-setting-item");
    element.querySelector("svg").classList.remove("hidden");
    element.setAttribute("aria-checked", true);
  }
}
