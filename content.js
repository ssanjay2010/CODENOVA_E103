chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getPageContent") {
    sendResponse({
      text: document.body.innerText.slice(0, 4000)
    });
  }

  if (request.action === "highlight") {
    const elements = document.querySelectorAll("a, button");
    elements.forEach(el => {
      if (el.innerText.toLowerCase().includes(request.keyword.toLowerCase())) {
        el.style.border = "3px solid red";
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
});
