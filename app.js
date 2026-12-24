const today = new Date();
const month = today.getMonth() + 1;
const date = today.getDate();
const year = today.getFullYear();

const baseURL = `https://en.wikipedia.org/api/rest_v1/feed/featured/${year}/${month}/${date}`;

async function fetchData() {
  const res = await fetch(baseURL);
  const result = await res.json();
  console.log(result);
}
fetchData();
