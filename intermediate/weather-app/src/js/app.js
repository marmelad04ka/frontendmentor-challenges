import { initButtons } from "./components/button.js";
import {
  renderSettingList,
  renderOtherTodayWeather,
  renderDailyForecastWeather,
  renderHourlyForecastWeather,
  renderFavoritesList,
} from "./utils/html-generator.js";
import { getCityData, setCityListData, setErrorState } from "./utils/utils.js";
import {
  setStaticText,
  setDynammicText,
  setSkeletonText,
} from "./locales/i18n.js";
import {
  setCityData,
  weatherData,
  setWeatherData,
  setCityListStart,
} from "../config/init-state.js";
import { initInput } from "./components/input.js";
import { getWeather } from "./utils/geo.js";
import {
  setHourlyWeather,
  setStartPosition,
  closePopuponZoom,
  enableLoadingState,
  disableLoadingState,
  enabledLoadingTextState,
  disabledLoadingTextState,
} from "./utils/utils.js";

import { setTheme } from "./utils/theme.js";

setTheme(localStorage.getItem("theme") || "dark");
setStartPosition();

async function init() {
  enabledLoadingTextState();
  enableLoadingState();
  setSkeletonText();
  const minDelaySekeltonText = new Promise((resolve) =>
    setTimeout(resolve, 500),
  );
  await minDelaySekeltonText;
  disabledLoadingTextState();
  const cityData = await getCityData();
  setCityData(cityData);
  setCityListStart(setCityListData());

  await renderSettingList();
  setDynammicText();
  initInput();
  initButtons();
  try {
    setWeatherData(await getWeather());
    localStorage.setItem("weatherData", JSON.stringify(weatherData));
  } catch (err) {
    const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
    await minDelay;
    disableLoadingState();
    setErrorState();
    return;
  }
  const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
  setHourlyWeather();
  setStaticText();
  renderFavoritesList();
  renderOtherTodayWeather();
  renderDailyForecastWeather();
  renderHourlyForecastWeather();
  await minDelay;
  disableLoadingState();
}
init();
window.addEventListener("resize", closePopuponZoom);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", closePopuponZoom);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") document.body.classList.add("using-keyboard");
});
document.addEventListener("mousedown", () => {
  document.body.classList.remove("using-keyboard");
});
