
const convertButton = document.querySelector(".button-convert");
const selectConverted = document.querySelector(".to-currency");
const selectCurrency = document.querySelector(".from-currency");
const toConvertValue = document.querySelector(".value-to-convert");
const valueCurrencyConverted = document.querySelector(".value-converted");

// Lista das moedas suportadas (basta adicionar aqui)
const moedas = ["BRL", "USD", "EUR", "GBP", "BTC", "CAD", "JPY", "AUD", "CHF", "CNY", "ARS", "MXN"];

// Informações de cada moeda (nome, imagem, locale)
const currencyInfo = {
  BRL: { name: "Real Brasileiro", img: "./assets/BRA.png", locale: "pt-BR" },
  USD: { name: "Dólar Americano", img: "./assets/EUA.png", locale: "en-US" },
  EUR: { name: "Euro", img: "./assets/Euro.png", locale: "de-DE" },
  GBP: { name: "Libra Esterlina", img: "./assets/LIB.png", locale: "en-GB" },
  BTC: { name: "Bitcoin", img: "./assets/BTC.png", locale: "en-US" },
  CAD: { name: "Dólar Canadense", img: "./assets/CAD.png", locale: "en-CA" },
  JPY: { name: "Iene Japonês", img: "./assets/JPY.jpg", locale: "ja-JP" },
  AUD: { name: "Dólar Australiano", img: "./assets/AUD.png", locale: "en-AU" },
  CHF: { name: "Franco Suíço", img: "./assets/SUI.png", locale: "de-CH" },
  CNY: { name: "Yuan Chinês", img: "./assets/CNY.png", locale: "zh-CN" },
  ARS: { name: "Peso Argentino", img: "./assets/ARS.jpg", locale: "es-AR" },
  MXN: { name: "Peso Mexicano", img: "./assets/MXN.png", locale: "es-MX" }
};

// Atualiza nomes e bandeiras
function updateCurrencyUI(from, to) {
  const fromName = document.getElementById("name-input");
  const fromImg = document.getElementById("img-input");
  const toName = document.getElementById("currency-name");
  const toImg = document.getElementById("currency-img");

  fromName.textContent = currencyInfo[from].name;
  fromImg.src = currencyInfo[from].img;
  toName.textContent = currencyInfo[to].name;
  toImg.src = currencyInfo[to].img;
}

// Busca as taxas da API
async function fetchRates() {
  const query = moedas
    .filter(m => m !== "BRL")
    .map(m => `${m}-BRL`)
    .join(",");

  const url = `https://economia.awesomeapi.com.br/json/last/${query}`;
  const response = await fetch(url);
  const data = await response.json();

  const rates = { BRL: 1 };
  moedas.forEach(m => {
    if (m === "BRL") return;
    const key = `${m}BRL`;
    rates[m] = parseFloat(data[key].bid);
  });

  return rates;
}

// Converte valores
async function convertValues() {
  const inputValue = parseFloat(document.querySelector(".input-value").value) || 0;
  const from = selectCurrency.value;
  const to = selectConverted.value;

  const rates = await fetchRates();

  // Conversão: de moeda origem → BRL → moeda destino
  const valorConvertido = (inputValue * rates[from]) / rates[to];

  // Mostra valores formatados
  toConvertValue.innerHTML = new Intl.NumberFormat(currencyInfo[from].locale, {
    style: "currency",
    currency: from
  }).format(inputValue);

  valueCurrencyConverted.innerHTML = new Intl.NumberFormat(currencyInfo[to].locale, {
    style: "currency",
    currency: to
  }).format(valorConvertido);

  // Atualiza bandeiras e nomes
  updateCurrencyUI(from, to);
}

// Eventos
selectCurrency.addEventListener("change", convertValues);
selectConverted.addEventListener("change", convertValues);
convertButton.addEventListener("click", convertValues);

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  convertValues();
  setInterval(convertValues, 86400000); // Atualiza a cada 24h
});