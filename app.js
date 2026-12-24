const today = new Date();
const month = today.getMonth() + 1;
const date = today.getDate();
const year = today.getFullYear();

const baseURL = `https://en.wikipedia.org/api/rest_v1/feed/featured/${year}/${month}/${date}`;

// variables
const imageOTD = document.getElementById("imageOTD");
const tfa = document.getElementById("tfa");
const mostread = document.getElementById("mostread");
const otd = document.getElementById("otd");
const dyk = document.getElementById("dyk");

async function fetchData() {
  try {
    const response = await fetch(baseURL);
    if (!response.ok) {
      return "Data not found.";
    }
    const result = await response.json();
    console.log(result);
    fetchImage(result.image);
    fetchTFA(result.tfa);
    fetchMostRead(result.mostread);
    fetchOTD(result.onthisday);
    fetchDYK(result.dyk);
  } catch (error) {
    console.error(error);
  }
}

function fetchImage(data) {
  const image = document.createElement("img");
  image.src = data?.image?.source || "";
  image.alt = data.title;

  const imageDetail = document.createElement("div");
  imageDetail.classList.add("imageDetail");
  imageDetail.innerHTML = `
    <h4>${data.artist.name}</h4>
    <p>${data.description.html}</p>
  `;
  imageOTD.append(image, imageDetail);
}
function fetchTFA(data) {
  const title = data.normalizedtitle;
  const image = data?.originalimage?.source || "";
  const description = data.description;
  const extract = data.extract_html;
  tfa.innerHTML = `
    <div class="articleData">
        <h3>${title}</h3>
        <span>${description}</span>
        <p>${extract}</p>
        </div>
    <div class="articleProfile">
    <img src="${image}">
    </div>
  `;
}
function fetchMostRead(data) {
  data.articles.slice(0, 12).forEach((article) => {
    const title = article.normalizedtitle;
    const description = article.description;
    const image = article.thumbnail?.source || "";
    const views = article.views;
    const mostreadBlock = document.createElement("div");
    mostreadBlock.classList.add("mostReadDiv");
    mostreadBlock.innerHTML = `
    ${article.thumbnail?.source ? `<img src=${image}>` : ""}
    <div>
    <h3>${title}</h3>
    <p>${description}</p>
    <span>${views} views</span>
    </div>
    `;
    mostread.appendChild(mostreadBlock);
  });
}
function fetchOTD(data) {
  data.forEach((elem) => {
    const text = elem.text;
    const year = elem.year;
    const otdBlock = document.createElement("div");
    otdBlock.classList.add("otdDiv");
    otdBlock.innerHTML = `
        <h3>${year}</h3>
        <p>${text}</p>
    `;
    otd.appendChild(otdBlock);
  });
}
function fetchDYK(data) {
  console.log(data);
  data.forEach((elem) => {
    const dykDiv = document.createElement("div");
    dykDiv.classList.add("dykDiv");
    dykDiv.innerHTML = `
        <p>${elem.html}</p>
    `;
    dyk.appendChild(dykDiv);
  });
}
fetchData();
