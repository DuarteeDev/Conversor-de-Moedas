async function convert() {
  const amount = document.getElementById('amount').value;
  const fromCurrency = document.getElementById('from-currency').value;
  const toCurrency = document.getElementById('to-currency').value;
  
  if (!amount || isNaN(amount)) {
    alert('Digite um valor válido!');
    return;
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
    const data = await response.json();
    const rate = data.rates[toCurrency];
    const result = (amount * rate).toFixed(2);
    
    document.getElementById('result').innerHTML = `
      <p>${amount} ${fromCurrency} = ${result} ${toCurrency}</p>
      <small>Taxa: 1 ${fromCurrency} = ${rate} ${toCurrency}</small>
    `;
  } catch (error) {
    document.getElementById('result').innerHTML = 'Erro ao buscar dados.';
  }
}