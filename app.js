const WORKER_BASE_URL = "https://your-worker-name.your-subdomain.workers.dev";

const form = document.getElementById("shorten-form");
const urlInput = document.getElementById("url-input");
const submitBtn = document.getElementById("submit-btn");
const errorBox = document.getElementById("error-box");
const resultBox = document.getElementById("result-box");
const shortUrlLink = document.getElementById("short-url-link");
const copyBtn = document.getElementById("copy-btn");
const copyText = document.getElementById("copy-text");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const originalUrl = urlInput.value.trim();

    if (!originalUrl) return;

    hideError();
    resultBox.classList.add("hidden");
    submitBtn.disabled = true;
    submitBtn.textContent = "Shortening...";

    try {
        const response = await fetch(`${WORKER_BASE_URL}/api/shorten`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: originalUrl })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to shorten URL.");
        }

        shortUrlLink.href = data.shortUrl;
        shortUrlLink.textContent = data.shortUrl;
        resultBox.classList.remove("hidden");
        copyText.textContent = "Copy";
    } catch (err) {
        showError(err.message || "Something went wrong. Please try again.");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Shorten";
    }
});

copyBtn.addEventListener("click", async () => {
    const urlToCopy = shortUrlLink.textContent;
    if (!urlToCopy) return;

    try {
        await navigator.clipboard.writeText(urlToCopy);
        copyText.textContent = "Copied!";
        setTimeout(() => {
            copyText.textContent = "Copy";
        }, 2000);
    } catch {
        // Fallback for older browsers or restricted contexts
        const tempInput = document.createElement("input");
        tempInput.value = urlToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        copyText.textContent = "Copied!";
        setTimeout(() => {
            copyText.textContent = "Copy";
        }, 2000);
    }
});

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");
}

function hideError() {
    errorBox.textContent = "";
    errorBox.classList.add("hidden");
}