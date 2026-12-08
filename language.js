const toggle = document.querySelector("#language-toggle");
const localized = document.querySelectorAll("[data-lang]");
const preferenceKey = "homepage-language";

function preferredLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "zh" || requested === "en") return requested;

  try {
    return localStorage.getItem(preferenceKey) === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

function showLanguage(language) {
  const isChinese = language === "zh";
  const locale = isChinese ? "zh-CN" : "en";
  document.documentElement.lang = locale;
  document.title = isChinese ? "叶晓青 · 武汉大学" : "Xiaoqing Ye · Wuhan University";
  for (const element of localized) {
    element.hidden = element.dataset.lang !== locale;
  }
}

showLanguage(preferredLanguage());
toggle.hidden = false;

toggle.addEventListener("click", () => {
  const language = document.documentElement.lang === "en" ? "zh" : "en";
  showLanguage(language);

  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);

  try {
    localStorage.setItem(preferenceKey, language);
  } catch {
    // The URL still preserves the selected language when storage is disabled.
  }
});
