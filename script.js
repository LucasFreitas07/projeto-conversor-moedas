const convertButton = document.querySelector(".convert-button");
const currencySelectDestination = document.querySelector(".currency-select-destination"); 
const currencySelectOrigin = document.querySelector(".currency-select-origin"); 

async function convertValues() {
  const inputCurrencyValue = document.querySelector(".input-currency").value;
  const currencyValueConverted = document.querySelector(".currency-value");
  const currencyValueToConvert = document.querySelector(".currency-value-to-convert");

  const valueAsNumber = parseFloat(inputCurrencyValue.replace(",", "."));
  
  const originCurrencyCode = currencySelectOrigin.value;
  const destinationCurrencyCode = currencySelectDestination.value;

  
  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: originCurrencyCode, 
  }).format(valueAsNumber);

 try {
  let exchangeRate;

  // Caso 1: destino é BRL → só precisa da cotação origem → BRL
  if (destinationCurrencyCode === "BRL") {
    const data = await fetch(`https://economia.awesomeapi.com.br/json/last/${originCurrencyCode}-BRL`)
      .then(res => res.json());
    exchangeRate = parseFloat(data[`${originCurrencyCode}BRL`].bid);
  }

  // Caso 2: origem é BRL → precisamos da cotação destino → BRL, mas ao contrário
  else if (originCurrencyCode === "BRL") {
    const data = await fetch(`https://economia.awesomeapi.com.br/json/last/${destinationCurrencyCode}-BRL`)
      .then(res => res.json());
    exchangeRate = 1 / parseFloat(data[`${destinationCurrencyCode}BRL`].bid);
  }

  // Caso 3: nenhuma é BRL → fazemos o cálculo universal via BRL
  else {
    const [originData, destinationData] = await Promise.all([
      fetch(`https://economia.awesomeapi.com.br/json/last/${originCurrencyCode}-BRL`).then(res => res.json()),
      fetch(`https://economia.awesomeapi.com.br/json/last/${destinationCurrencyCode}-BRL`).then(res => res.json())
    ]);

    const originToBRL = parseFloat(originData[`${originCurrencyCode}BRL`].bid);
    const destinationToBRL = parseFloat(destinationData[`${destinationCurrencyCode}BRL`].bid);
    exchangeRate = originToBRL / destinationToBRL;
  }

  // Faz a conversão
  const convertedValue = valueAsNumber * exchangeRate;

  // Formata o resultado
  const currencyLocales = {
    "USD": "en-US", "EUR": "de-DE", "BRL": "pt-BR", "CHF": "de-CH",
    "ARS": "es-AR", "JPY": "ja-JP", "GBP": "en-GB", "CNY": "zh-CN"
  };
  const locale = currencyLocales[destinationCurrencyCode] || "en-US";

  currencyValueConverted.innerHTML = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: destinationCurrencyCode
  }).format(convertedValue);

} catch (error) {
  console.error("Erro na conversão:", error);
  alert("Ops! Não foi possível converter as moedas. Verifique os códigos e tente novamente.");
  currencyValueConverted.innerHTML = "0,00";
}
}

const currencies = {
  "USD": { name: "Dólar Americano", image: "./Assets/dolar.png" },
  "EUR": { name: "Euro", image: "./Assets/euro.png" },
  "BRL": { name: "Real Brasileiro", image: "./Assets/real.png" },
  "GBP": { name: "Libra Esterlina", image: "./Assets/libra.png" },
  "JPY": { name: "Iene Japonês", image: "./Assets/iene.png" },
  "ARS": { name: "Peso Argentino", image: "./Assets/peso.png" },
  "CHF": { name: "Franco Suíço", image: "./Assets/franco.png" },
  "CNY": { name: "Yuan Chinês", image: "./Assets/yuan.png" }
};

function changeCurrencyOrigin() {
  const code = currencySelectOrigin.value;
  const currencyInfo = currencies[code];

  if (currencyInfo) {
    document.getElementById("currency-name-origin").innerHTML = currencyInfo.name;
    document.querySelector(".currency-img-origin").src = currencyInfo.image;
  }
}

function changeCurrencyDestination() {
  const code = currencySelectDestination.value;
  const currencyInfo = currencies[code];

  if (currencyInfo) {
    document.getElementById("currency-name-destination").innerHTML = currencyInfo.name;
    document.querySelector(".currency-img-destination").src = currencyInfo.image;
  }
}

currencySelectOrigin.addEventListener("change", changeCurrencyOrigin);
currencySelectDestination.addEventListener("change", changeCurrencyDestination);
convertButton.addEventListener("click", convertValues);

