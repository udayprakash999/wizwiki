// variables
const randomBtn = document.getElementById("randomBtn");
const articleWrapper = document.getElementById("articleWrapper");
const searchWiki = document.getElementById("searchWiki");
const inputSearch = document.getElementById("inputSearch");
const nextButton = document.getElementById("next");
const suggestionList = document.getElementById("suggestionList");
// URL
const searchRandom = `https://en.wikipedia.org/api/rest_v1/page/random/summary/`;
const searchBaseURL = `https://en.wikipedia.org/w/rest.php/v1/search/page?q=`;

async function searchRandomWiki() {
  const response = await fetch(searchRandom);
  const result = await response.json();
  generateArticle(result);
}
async function searchSpecificWiki(term) {
  if (term.length > 2) {
    const response = await fetch(`${searchBaseURL}${term}&limit=10`);
    const result = await response.json();
    suggestionList.classList.add('autoSuggest')
    suggestionList.innerHTML = "";
    genrateSuggestionList(result);
  } else {
    suggestionList.innerHTML = "";
    suggestionList.classList.remove('autoSuggest')
  }
}
function genrateSuggestionList(data) {
  const list = data.pages;
  list.forEach((e) => {
    console.log(e.title);
    const listItem = document.createElement("li");
    listItem.classList.add("listItem");
    listItem.innerHTML = e.title;
    suggestionList.appendChild(listItem);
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
  const thumbnail = data.thumbnail.source;
  const width = thumbnail.width;
  const height = thumbnail.height;
  // Link
  const urlDesktop = data.content_urls.desktop.page;
  const urlMobile = data.content_urls.mobile.page;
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
        <img src="${thumbnail}" style="width:'${width}px'; height:'${height}px';">
        </div>
          <div class="articleExtract">
          ${extract}
          <a href="${urlDesktop}" class="articleLink">Read More</a>
          </div>
        </div>
      `;
  articleWrapper.appendChild(articleModal);
}

searchRandomWiki();
nextButton.addEventListener("click", () => {
  searchRandomWiki();
});
searchWiki.addEventListener("change", (e) => {
  e.preventDefault();
  const result = inputSearch.value;
  console.log(result);
});
inputSearch.addEventListener("input", (e) => {
  console.log(e.target.value);
  searchSpecificWiki(e.target.value);
});
