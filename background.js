// When the toolbar icon is clicked, open the simulator with the current site.
chrome.action.onClicked.addListener((tab) => {
  const isWebPage = tab && tab.url && /^https?:/i.test(tab.url);
  const startUrl = isWebPage ? tab.url : "https://www.google.com";
  chrome.tabs.create({
    url: chrome.runtime.getURL("simulator.html") + "?url=" + encodeURIComponent(startUrl)
  });
});
