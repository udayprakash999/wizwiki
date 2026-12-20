// variables
const randomBtn = document.getElementById("randomBtn");
// URL
const searchRandom = `https://en.wikipedia.org/api/rest_v1/page/random/summary/`;

async function searchRandomWiki() {
  const response = await fetch(searchRandom);
  const result = await response.json();
  generateArticle(result);
}
randomBtn.addEventListener("click", () => {
  searchRandomWiki();
});
function generateArticle(data) {
  // Text Data
  const title = data.title;
  const desc = data.description;
  const extract = data.extract;
  const lang = data.lang;
  // Image Data
  const thumbnail = data.thumbnail.source;
  const width = thumbnail.width;
  // Link
  const urlDesktop = data.content_urls.desktop.page;
  const urlMobile = data.content_urls.mobile.page;

  console.log(title);
}
