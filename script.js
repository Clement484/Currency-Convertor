const API_KEY = '63d0a0d4109bd698b7ef19e2'; 

const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const resultDiv = document.getElementById('result');
const convertBtn = document.getElementById('convertBtn');

// Function to populate currency dropdowns
function populateCurrencies(currencies) {
  for (let currency in currencies) {
    let option = document.createElement('option');
    option.value = currency;
    option.textContent = `${currencies[currency]}`; 
    fromCurrencySelect.appendChild(option.cloneNode(true)); 
    toCurrencySelect.appendChild(option); 
  }
}

// Fetch the list of currencies and populate dropdowns
fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/codes`)
  .then((response) => response.json())
  .then((data) => {
    if (data.result === 'success') {
      populateCurrencies(data.supported_codes);
    } else {
      console.error('Error fetching currency list');
      resultDiv.innerHTML = 'Error fetching currency list';
    }
  })
  .catch((error) => {
    console.error('Error:', error);
    resultDiv.innerHTML = 'Failed to fetch currency list. Try again later.';
  });

  
convertBtn.addEventListener('click', function () {
  const amount = amountInput.value;
  const fromCurrency = fromCurrencySelect.value;
  const toCurrency = toCurrencySelect.value;

  if (!amount || isNaN(amount) || amount <= 0) {
    resultDiv.innerHTML = 'Please enter a valid amount!';
    return;
  }

  fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`)
    .then((response) => response.json())
    .then((data) => {
      if (data.result === 'success') {
        const exchangeRate = data.conversion_rates[toCurrency];
        const convertedAmount = (amount * exchangeRate).toFixed(2);

        resultDiv.innerHTML = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
      } else {
        resultDiv.innerHTML = 'Error fetching exchange rates!';
      }
    })
    .catch((error) => {
      console.error('Error:', error);
      resultDiv.innerHTML = 'Failed to fetch exchange rates. Try again later.';
    });
});
