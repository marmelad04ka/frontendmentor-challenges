import {
  searchPlaceInputDom,
  searchPlaceContainerDom,
  searchPlaceHeaderInputDom,
  searchPlaceEmptyStateDom,
  searchPlaceListDom,
  searchPlaceNoResultDom,
  searchFavoritesInputDom,
  searchPlaceHeaderDom,
  searchWeatherBtnDom,
  searchPlaceInputFullDom,
} from "../constant/dom-elements.js";
import {
  setCityList,
  citySearchList,
  favoritesList,
  setSearchFavorites,
  cityList,
} from "../../config/init-state.js";
import {
  getBrowserLang,
  scoreMatch,
  setNotFoundFavoritesList,
} from "../utils/utils.js";
import {
  renderSearchPlace,
  renderFavoritesList,
} from "../utils/html-generator.js";
import { getCurrentLang } from "../locales/i18n.js";

export function initInput() {
  initMainInput();
  initSearchPlaceInput();
  initSearchFavoritesInput();
  closeDialog();

  document.addEventListener("click", function (event) {
    if (
      searchPlaceContainerDom.open &&
      !searchPlaceContainerDom.contains(event.target) &&
      !searchWeatherBtnDom.contains(event.target) &&
      !searchPlaceInputDom.contains(event.target)
    ) {
      searchPlaceInputDom.value = "";
      searchPlaceContainerDom.close();
    }
  });
}
let isDesktop = matchMedia("(min-width: 1199px)").matches;
const maxLengthSearchValue = isDesktop ? 15 : 15;

function initMainInput() {
  searchPlaceInputDom.addEventListener("input", () => {
    let isDesktop = matchMedia("(min-width: 1199px)").matches;
    if (isDesktop) {
      searchPlaceContainerDom.show();
      searchPlaceContainerDom.classList.remove("search-place-sheet");
      searchPlaceContainerDom.classList.add("search-place-popover");
      searchPlaceContainerDom.removeAttribute("aria-modal");
      searchPlaceHeaderDom.classList.add("hidden");
      searchPlaceInputDom.focus();
      const el = document.querySelector(
        ".search-place-container.search-place-popover[open]",
      );
      el.style.width = `${searchPlaceInputFullDom.getBoundingClientRect().width}px`;
      if (getCurrentLang() === "en") {
        el.style.left = "clamp(2.2rem, 1.32rem + 1.18vw, 3.2rem)";
      } else {
        el.style.left = 0;
      }
    } else {
      searchPlaceContainerDom.showModal();
      searchPlaceContainerDom.classList.add("search-place-sheet");
      searchPlaceContainerDom.classList.remove("search-place-popover");
      searchPlaceContainerDom.setAttribute("aria-modal", true);
      searchPlaceHeaderDom.classList.remove("hidden");
      searchPlaceContainerDom.style.width = `100vw`;
    }
    searchPlaceInputDom.setAttribute("aria-expanded", "true");

    let result = "";

    for (const element of searchPlaceInputDom.value) {
      if (element === "," || element === " ") {
        break;
      }
      result += element;
    }

    if (isDesktop) {
      searchPlaceInputDom.value = result;
    } else {
      searchPlaceHeaderInputDom.value = result;
    }
    runSearch({
      rawQuery: result,
      maxLength: maxLengthSearchValue,
    });

    setSearchStatePlace();
  });
}

function initSearchPlaceInput() {
  searchPlaceHeaderInputDom.addEventListener("input", () => {
    runSearch({
      rawQuery: searchPlaceHeaderInputDom.value,
      maxLength: maxLengthSearchValue,
    });
    setSearchStatePlace();
  });

  searchPlaceHeaderInputDom.addEventListener("focus", () => {
    runSearch({
      rawQuery: searchPlaceHeaderInputDom.value,
      maxLength: maxLengthSearchValue,
    });
    setSearchStatePlace();
  });
}

function initSearchFavoritesInput() {
  searchFavoritesInputDom.addEventListener("input", () => {
    let searchFavorites = [];
    for (const key in favoritesList) {
      if (!Object.hasOwn(favoritesList, key)) continue;

      const element = favoritesList[key];
      if (
        element.en
          .toLowerCase()
          .includes(searchFavoritesInputDom.value.toLowerCase()) ||
        element.ru
          .toLowerCase()
          .includes(searchFavoritesInputDom.value.toLowerCase())
      ) {
        searchFavorites.push(element);
      }
    }

    setSearchFavorites(searchFavorites);

    renderFavoritesList();

    setNotFoundFavoritesList();
  });
}

function closeDialog() {
  searchPlaceContainerDom.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      searchPlaceInputDom.setAttribute("aria-expanded", "false");
      searchPlaceInputDom.value = "";
    }
  });
}

function setSearchStatePlace() {
  let isDesktop = matchMedia("(min-width: 1199px)").matches;
  searchPlaceEmptyStateDom.classList.add("hidden");
  if (!isDesktop) {
    if (searchPlaceHeaderInputDom.value === "") {
      searchPlaceEmptyStateDom.classList.remove("hidden");
      searchPlaceListDom.classList.add("hidden");
    }

    if (searchPlaceHeaderInputDom.value !== "") {
      searchPlaceEmptyStateDom.classList.add("hidden");
      searchPlaceListDom.classList.remove("hidden");
    }
  } else {
    if (searchPlaceInputDom.value === "") {
      searchPlaceContainerDom.close();
    }
  }
  setSearchListDom();
}

function setSearchListDom() {
  let isDesktop = matchMedia("(min-width: 1199px)").matches;

  if (!isDesktop) {
    if (citySearchList.length === 0 && searchPlaceHeaderInputDom.value === "") {
      searchPlaceListDom.classList.add("hidden");
      searchPlaceNoResultDom.classList.add("hidden");
      searchPlaceEmptyStateDom.classList.remove("hidden");
    }

    if (citySearchList.length === 0 && searchPlaceHeaderInputDom.value !== "") {
      searchPlaceListDom.classList.add("hidden");
      searchPlaceNoResultDom.classList.remove("hidden");
    }
  } else {
    if (citySearchList.length === 0 && searchPlaceInputDom.value !== "") {
      searchPlaceListDom.classList.add("hidden");
      searchPlaceNoResultDom.classList.remove("hidden");
    }
  }

  if (citySearchList.length != 0) {
    searchPlaceListDom.classList.remove("hidden");
    searchPlaceNoResultDom.classList.add("hidden");
  }
}

function runSearch({ rawQuery, maxLength }) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    setCityList([]);
    return;
  }

  const matched = [];
  for (const el of cityList) {
    const score = scoreMatch(el, q);
    if (score > 0) matched.push({ el, score });
  }

  matched.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const la = Math.min(a.el._en.length, a.el._ru.length);
    const lb = Math.min(b.el._en.length, b.el._ru.length);
    return la - lb;
  });

  setCityList(matched.slice(0, maxLength).map((m) => m.el));
  renderSearchPlace();
}
