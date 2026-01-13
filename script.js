const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amount = document.getElementById('amount');
const result = document.getElementById('result');
const convertBtn = document.getElementById('convertBtn');

// List of common currencies supported by Frankfurter API
const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "INR", "CNY", "BRL"];

function populateCurrencyDropdowns() {
  currencies.forEach(code => {
    const option1 = new Option(code, code);
    const option2 = new Option(code, code);
    fromCurrency.appendChild(option1);
    toCurrency.appendChild(option2);
  });
  fromCurrency.value = 'USD';
  toCurrency.value = 'EUR';
}

populateCurrencyDropdowns();

// Convert currency using Frankfurter API
convertBtn.addEventListener('click', async () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amountValue = parseFloat(amount.value);

  if (!amountValue || amountValue <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  if (from === to) {
    result.textContent = `${amountValue} ${from} = ${amountValue} ${to}`;
    return;
  }

  const url = `https://api.frankfurter.app/latest?amount=${amountValue}&from=${from}&to=${to}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    const rate = data.rates[to];
    result.textContent = `${amountValue} ${from} = ${rate.toFixed(2)} ${to}`;
  } catch (err) {
    result.textContent = "Error fetching exchange rate. Please try again.";
    console.error(err);
  }
});
