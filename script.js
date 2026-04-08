const BTC_PIZZA = 10000; // Valor de la pizza en bitcoins declarado como constante porque ese valor no fluctúa.
let contador = 20; // Valor inicial del contador de segundos restantes para la actualizacin de la cotización.

async function obtenerPrecio() { 
  try {
    // BTC a USD
    const btcRes = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
    const btcData = await btcRes.json();
    const btcUSD = btcData.bitcoin.usd;

    // USD a ARS
    const dolarRes = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const dolarData = await dolarRes.json();
    const usdARS = dolarData.rates.ARS;

    const btcARS = btcUSD * usdARS;
    const totalUSD = BTC_PIZZA * btcUSD;
    const totalARS = BTC_PIZZA * btcARS;

    // actualizar UI
    document.getElementById("btc-usd").innerText = "U$D" + btcUSD.toLocaleString("en-US");
    document.getElementById("btc-ars").innerText = "AR$" + btcARS.toLocaleString("es-AR");

    document.getElementById("total-usd").innerText = "$" + totalUSD.toLocaleString("en-US");
    document.getElementById("total-ars").innerText = "$" + totalARS.toLocaleString("es-AR");

  } catch (error) {
    console.error(error);
  }
}

// contador visual
function iniciarContador() {
  setInterval(() => {
    contador--;
    if (contador <= 0) {
      contador = 20;
      obtenerPrecio();
    }
    document.getElementById("contador").innerText = contador;
  }, 1000);
}

// iniciar todo
obtenerPrecio();
iniciarContador();