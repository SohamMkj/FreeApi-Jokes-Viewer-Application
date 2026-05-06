const API_URL = "https://api.freeapi.app/api/v1/public/randomjokes";

const loading = document.getElementById("loading");

const errorDiv = document.getElementById("error");

const jokeContainer = document.getElementById("jokeContainer");

const jokeSetup = document.getElementById("jokeSetup");

const jokePunchline = document.getElementById("jokePunchline");

const showPunchlineBtn = document.getElementById("showPunchlineBtn");

const newJokeBtn = document.getElementById("newJokeBtn");

let jokes = [];

let currentIndex = 0;

async function fetchJokes() {
  try {
    loading.style.display = "block";

    jokeContainer.classList.add("hidden");

    errorDiv.classList.add("hidden");

    const response = await fetch(API_URL);

    const result = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch jokes");
    }

    jokes = result.data.data;

    currentIndex = 0;

    showJoke();

    loading.style.display = "none";

    jokeContainer.classList.remove("hidden");
  } catch (error) {
    loading.style.display = "none";

    errorDiv.classList.remove("hidden");

    errorDiv.innerText = error.message;
  }
}

function showJoke() {
  const joke = jokes[currentIndex];

  jokeSetup.innerText = joke.content;

  if (joke.categories.length > 0) {
    jokePunchline.innerText = `Category: ${joke.categories.join(", ")}`;
  } else {
    jokePunchline.innerText = "Category: General";
  }

  jokePunchline.classList.add("hidden");
}

showPunchlineBtn.addEventListener("click", () => {
  jokePunchline.classList.remove("hidden");
});

newJokeBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= jokes.length) {
    fetchJokes();
  } else {
    showJoke();
  }
});

fetchJokes();
