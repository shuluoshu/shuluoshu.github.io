const toggle = document.querySelector("#language-toggle");
const localized = document.querySelectorAll("[data-lang]");

function showLanguage(language) {
  const isChinese = language === "zh";
  const locale = isChinese ? "zh-CN" : "en";
  document.documentElement.lang = locale;
  document.title = isChinese ? "叶晓青 · 武汉大学" : "Xiaoqing Ye · Wuhan University";
  for (const element of localized) {
    element.hidden = element.dataset.lang !== locale;
  }
}

const requestedLanguage = new URLSearchParams(location.search).get("lang");
showLanguage(requestedLanguage === "zh" ? "zh" : "en");
toggle.hidden = false;

toggle.addEventListener("click", () => {
  const language = document.documentElement.lang === "en" ? "zh" : "en";
  showLanguage(language);

  const url = new URL(location.href);
  if (language === "zh") {
    url.searchParams.set("lang", "zh");
  } else {
    url.searchParams.delete("lang");
  }
  history.replaceState(null, "", url);
});
