// variables
const articleWrapper = document.getElementById("articleWrapper");
const searchWiki = document.getElementById("searchWiki");
const inputSearch = document.getElementById("inputSearch");
const nextButton = document.getElementById("next");
const suggestionList = document.getElementById("suggestionList");
// URL
const baseUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/`;
const searchRandom = `https://en.wikipedia.org/api/rest_v1/page/random/summary/`;
const searchBaseURL = `https://en.wikipedia.org/w/rest.php/v1/search/page?q=`;

async function searchRandomWiki() {
  try {
    const response = await fetch(searchRandom);
    if (!response.ok) {
      throw new Error("Article not found.");
    }
    const result = await response.json();
    generateArticle(result);
  } catch (error) {
    articleWrapper.innerHTML = `<h3>No Articles Found</h3>`;
  }
}
async function fetchSuggestion(term) {
  if (term.length > 2) {
    try {
      const response = await fetch(`${searchBaseURL}${term}&limit=10`);
      if (!response.ok) {
        throw new Error("Suggestions not found.");
      }
      const result = await response.json();
      suggestionList.classList.add("autoSuggest");
      suggestionList.innerHTML = "";
      genrateSuggestionList(result);
    } catch (error) {
      console.error(error);
      suggestionList.innerHTML = "";
      suggestionList.classList.remove("autoSuggest");
    }
  } else {
    suggestionList.innerHTML = "";
    suggestionList.classList.remove("autoSuggest");
  }
}
async function fetchArticle(title) {
  try {
    const response = await fetch(`${baseUrl}${title}`);
    if (!response.ok) {
      throw new Error("Article not found.");
    }
    const result = await response.json();
    generateArticle(result);
  } catch (error) {
    articleWrapper.innerHTML = `<h3>No Articles Found</h3>`;
  }
}
function genrateSuggestionList(data) {
  const list = data.pages;
  list.forEach((e) => {
    const listItem = document.createElement("li");
    listItem.classList.add("listItem");
    listItem.textContent = e.title;
    suggestionList.appendChild(listItem);
    listItem.addEventListener("click", () => {
      fetchArticle(e.title);
      suggestionList.innerHTML = "";
      suggestionList.classList.remove("autoSuggest");
    });
  });
}
function generateArticle(data) {
  articleWrapper.innerHTML = ``;
  // Text Data
  const title = data.title;
  const desc = data.description;
  const extract = data.extract_html;
  const lang = data.lang;
  // Image Data
  const thumbnail = data.thumbnail?.source || null;
  const width = data?.thumbnail?.width || "auto";
  const height = data?.thumbnail?.height || "auto";
  // Link
  const urlDesktop = data?.content_urls?.desktop?.page || "#";
  const urlMobile = data?.content_urls?.mobile?.page || "#";
  const articleModal = document.createElement("div");
  articleModal.classList.add("articleModal");
  articleModal.innerHTML = `
        <div class="articleHeader">
          <div class="articleName">
            <h2>${title}</h2>
            <h4>${desc}</h4>
          </div>
        </div>
        <div class="articleBody">
        <div class="articleThumbnail">
        ${
          thumbnail
            ? `        <img src="${thumbnail}" style="width:${width}px; height:${height}px;">`
            : ""
        }
        </div>
          <div class="articleExtract">
          ${extract}
          <a href="${urlDesktop}" class="articleLink">Read More</a>
          </div>
        </div>
      `;
  articleWrapper.appendChild(articleModal);
  inputSearch.value = title;
}
nextButton.addEventListener("click", () => {
  searchRandomWiki();
});
searchWiki.addEventListener("submit", (e) => {
  e.preventDefault();
  const result = inputSearch.value;
  suggestionList.classList.remove("autoSuggest");
  fetchArticle(encodeURIComponent(result));
});
inputSearch.addEventListener("input", (e) => {
  fetchSuggestion(encodeURIComponent(e.target.value));
});

searchRandomWiki();
