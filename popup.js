document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('saveButton').addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: "save"});
    });
  });

  document.getElementById('loadButton').addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: "load"});
    });
  });
});
