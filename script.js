// ---------------------------------------------
// Passage — Language Translation Tool
// CodeAlpha AI Internship — Project 1
// ---------------------------------------------

// A compact, common set of languages (code + display name).
const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ar", name: "Arabic" },
  { code: "zh", name: "Chinese (Simplified)" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "hi", name: "Hindi" },
  { code: "yo", name: "Yoruba" },
  { code: "ig", name: "Igbo" },
  { code: "ha", name: "Hausa" },
  { code: "sw", name: "Swahili" },
  { code: "tr", name: "Turkish" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "vi", name: "Vietnamese" },
];

const sourceLangEl = document.getElementById("sourceLang");
const targetLangEl = document.getElementById("targetLang");
const sourceTextEl = document.getElementById("sourceText");
const outputTextEl = document.getElementById("outputText");
const charCountEl = document.getElementById("charCount");
const gateCodeEl = document.getElementById("gateCode");
const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const loaderEl = document.getElementById("loader");
const errorEl = document.getElementById("errorMsg");
const themeToggle = document.getElementById("themeToggle");

function populateLanguages() {
  LANGUAGES.forEach((lang) => {
    const opt1 = document.createElement("option");
    opt1.value = lang.code;
    opt1.textContent = lang.name;
    sourceLangEl.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = lang.code;
    opt2.textContent = lang.name;
    targetLangEl.appendChild(opt2);
  });
  sourceLangEl.value = "en";
  targetLangEl.value = "fr";
  updateGateCode();
}

function updateGateCode() {
  gateCodeEl.textContent = `GATE — ${sourceLangEl.value.toUpperCase()} → ${targetLangEl.value.toUpperCase()}`;
}

function updateCharCount() {
  charCountEl.textContent = sourceTextEl.value.length;
}

function setLoading(isLoading) {
  loaderEl.classList.toggle("hidden", !isLoading);
  outputTextEl.style.opacity = isLoading ? "0.15" : "1";
  translateBtn.disabled = isLoading;
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}
function clearError() {
  errorEl.classList.add("hidden");
  errorEl.textContent = "";
}

async function translateText() {
  const text = sourceTextEl.value.trim();
  clearError();

  if (!text) {
    showError("Type something before you translate it.");
    return;
  }

  const source = sourceLangEl.value;
  const target = targetLangEl.value;

  if (source === target) {
    outputTextEl.textContent = text;
    return;
  }

  setLoading(true);
  outputTextEl.textContent = "";

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${source}|${target}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("network");

    const data = await response.json();
    const translated = data?.responseData?.translatedText;

    if (!translated) throw new Error("empty");

    outputTextEl.textContent = translated;
  } catch (err) {
    outputTextEl.textContent = "";
    showError(
      "The translation didn't land — check your connection and try again."
    );
  } finally {
    setLoading(false);
  }
}

function swapLanguages() {
  const tempLang = sourceLangEl.value;
  sourceLangEl.value = targetLangEl.value;
  targetLangEl.value = tempLang;

  const outputContent = outputTextEl.textContent;
  const isPlaceholder = outputContent === "Your translation will land here.";

  if (!isPlaceholder && outputContent.trim()) {
    sourceTextEl.value = outputContent;
  }
  outputTextEl.textContent = "Your translation will land here.";

  updateCharCount();
  updateGateCode();
}

function copyOutput() {
  const content = outputTextEl.textContent;
  if (!content || content === "Your translation will land here.") return;

  navigator.clipboard.writeText(content).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = original), 1400);
  });
}

function clearInput() {
  sourceTextEl.value = "";
  updateCharCount();
  clearError();
  sourceTextEl.focus();
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
}

populateLanguages();
sourceTextEl.addEventListener("input", updateCharCount);
sourceLangEl.addEventListener("change", updateGateCode);
targetLangEl.addEventListener("change", updateGateCode);
translateBtn.addEventListener("click", translateText);
swapBtn.addEventListener("click", swapLanguages);
clearBtn.addEventListener("click", clearInput);
copyBtn.addEventListener("click", copyOutput);
themeToggle.addEventListener("click", toggleTheme);
themeToggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleTheme();
  }
});

sourceTextEl.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    translateText();
  }
});
