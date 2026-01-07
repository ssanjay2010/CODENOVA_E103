document.getElementById("ask").addEventListener("click", async () => {
  const query = document.getElementById("query").value;
  const responseBox = document.getElementById("response");

  responseBox.innerText = "Thinking...";

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "getPageContent" }, async (res) => {
    const prompt = `
You are a website assistant AI.
Answer ONLY using the website content below.
If navigation is required, mention the button or link name clearly.

Website Content:
${res.text}

User Question:
${query}
`;

    try {
      const aiResponse = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "mistral",
          prompt: prompt,
          stream: false
        })
      });

      const data = await aiResponse.json();
      responseBox.innerText = data.response;

      chrome.tabs.sendMessage(tab.id, {
        action: "highlight",
        keyword: query
      });

    } catch (error) {
      responseBox.innerText = "⚠️ Ollama is not running. Please start it.";
    }
  });
});
