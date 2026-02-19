
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const resultDiv = document.getElementById('result');
const resultAmountDiv = document.getElementById('resultAmount');
const exchangeRateDiv = document.getElementById('exchangeRate');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');


const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

async function convertCurrency() {
    
    const amount = amountInput.value;
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    
    if (amount === '' || amount <= 0) {
        showError('Please enter a valid amount');
        return;
    }

    loadingDiv.classList.add('show');
    resultDiv.classList.remove('show');
    errorDiv.classList.remove('show');

    try {
        
        
        const response = await fetch(`${API_URL}${fromCurrency}`);
        
        
        if (!response.ok) {
            throw new Error('Failed to fetch exchange rates');
        }

     
        const data = await response.json();

     
        const rate = data.rates[toCurrency];

        
        if (!rate) {
            throw new Error('Currency not found');
        }

     
        const convertedAmount = (amount * rate).toFixed(2);

        resultAmountDiv.textContent = `${convertedAmount} ${toCurrency}`;
        
        
        exchangeRateDiv.textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;

        
        loadingDiv.classList.remove('show');
        resultDiv.classList.add('show');

    } catch (error) {
    
        showError('Error: ' + error.message);
    }
}

function swapCurrencies() {
    
    const temp = fromCurrencySelect.value;
    
    
    fromCurrencySelect.value = toCurrencySelect.value;
    
    
    toCurrencySelect.value = temp;
}


function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    
    
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 5000);
}


convertBtn.addEventListener('click', convertCurrency);


swapBtn.addEventListener('click', swapCurrencies);


amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});


window.addEventListener('load', convertCurrency);