// variables
const randomBtn = document.getElementById("randomBtn");
const overlayModal = document.getElementById("overlayModal");
// URL
const searchRandom = `https://en.wikipedia.org/api/rest_v1/page/random/summary/`;

async function searchRandomWiki() {
  const response = await fetch(searchRandom);
  const result = await response.json();
  generateArticle(result);
}
randomBtn.addEventListener("click", () => {
  overlayModal.classList.add("active");
  searchRandomWiki();
  console.log("as");
});
function generateArticle(data) {
  // Text Data
  const title = data.title;
  const desc = data.description;
  const extract = data.extract_html;
  const lang = data.lang;
  // Image Data
  const thumbnail = data.thumbnail.source;
  const width = thumbnail.width;
  // Link
  const urlDesktop = data.content_urls.desktop.page;
  const urlMobile = data.content_urls.mobile.page;

  console.log(data);
  const articleModal = document.createElement("div");
  articleModal.classList.add("articleModal");
  articleModal.innerHTML = `
  <div id="closeBtn"><i class="fa-solid fa-xmark"></i></div>
        <div class="articleHeader">
          <div class="articleName">
            <h2>${title}</h2>
            <h4>${desc}</h4>
          </div>
        </div>
        <div class="articleBody">
        <div class="articleThumbnail">
        <img src="${thumbnail}" style="width:${width}">
        </div>
          <div class="articleExtract">
          ${extract}
          <a href="${urlDesktop}">Read More</a>
          </div>
        </div>
      `;
  overlayModal.appendChild(articleModal);
  const closeBtn = document.getElementById("closeBtn");
  closeBtn.addEventListener("click", () => {
    overlayModal.classList.remove("active");
    overlayModal.innerHTML = "";
  });
}
