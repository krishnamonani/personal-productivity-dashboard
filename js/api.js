// This file demonstrates async/await + fetch API

export async function fetchQuote() {
    try {
        const res = await fetch("https://api.quotable.io/random");
        if (!res.ok) throw new Error("Failed to fetch quote");

        const data = await res.json();
        document.getElementById("quote").textContent = `"${data.content}" — ${data.author}`;
    } catch (err) {
        document.getElementById("quote").textContent = "Could not load quote.";
        console.error(err);
    }
}
