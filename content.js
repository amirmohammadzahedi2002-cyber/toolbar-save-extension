chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "save") {
    saveDrawing();
  } else if (request.action === "load") {
    loadDrawing();
  }
});

function getStorageKey() {
  const pathParts = window.location.pathname.split('/');
  // Expected URL format: /panel/exchange/BTC-IRT/
  if (pathParts.length > 3 && pathParts[1] === 'panel' && pathParts[2] === 'exchange') {
    const tradingPair = pathParts[3];
    return `nobitexDrawings_${tradingPair}`;
  }
  console.error("Could not determine trading pair from URL.");
  return null;
}

function saveDrawing() {
  const storageKey = getStorageKey();
  if (!storageKey) {
    alert("Could not save drawing: invalid URL format.");
    return;
  }

  if (window.tvWidget && typeof window.tvWidget.chart === 'function') {
    const chart = window.tvWidget.chart();
    chart.save(function(data) {
      let saveData = {};
      saveData[storageKey] = data;
      chrome.storage.local.set(saveData, function() {
        if (chrome.runtime.lastError) {
          console.error("Error saving drawing data:", chrome.runtime.lastError);
          alert("Error saving drawing data.");
        } else {
          console.log(`Drawing data saved for ${storageKey}.`);
          alert("Drawing data saved for this trading pair!");
        }
      });
    });
  } else {
    console.error("TradingView chart not found.");
    alert("Could not find the TradingView chart on this page.");
  }
}

function loadDrawing() {
  const storageKey = getStorageKey();
  if (!storageKey) {
    alert("Could not load drawing: invalid URL format.");
    return;
  }

  chrome.storage.local.get(storageKey, function(data) {
    if (chrome.runtime.lastError) {
      console.error("Error loading drawing data:", chrome.runtime.lastError);
      alert("Error loading drawing data.");
      return;
    }

    if (data[storageKey]) {
      if (window.tvWidget && typeof window.tvWidget.chart === 'function') {
        const chart = window.tvWidget.chart();
        chart.load(data[storageKey]);
        console.log(`Drawing data loaded for ${storageKey}.`);
        alert("Drawing data loaded for this trading pair!");
      } else {
        console.error("TradingView chart not found.");
        alert("Could not find the TradingView chart on this page.");
      }
    } else {
      console.log(`No drawing data found to load for ${storageKey}.`);
      alert("No saved drawing data found for this trading pair.");
    }
  });
}
