const form = document.forms[0];
const nick = document.querySelector("#nick");
const search = document.querySelector("#search");
const user_img = document.querySelector(".user_img");
const user_name = document.querySelector(".user_name");
const name = document.querySelector(".name");
const bio = document.querySelector(".bio");
const follows = document.querySelector(".follows");
const following = document.querySelector(".following");
const repositories = document.querySelector(".repositories");
const btns = document.querySelector(".btns");
const profil = document.querySelector(".profil");
const repos = document.querySelector(".repos");
const profil_img = document.querySelector(".profil_img");
const logo = document.querySelector(".logo");
const image = document.querySelector(".image");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let elements = form.elements;
  console.log(elements[0].value);
  let username = search.value;
  fetch(`https://api.github.com/users/${username}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      form.innerHTML = `
      <h1>Repositories</h1>
      <p class="repo" id="repo">${data.public_repos}</p>
      <input type="search" id="search" placeholder="Search For Users">
      <img class="mini_img" src="${data.avatar_url}" alt="">
      `;

      logo.innerHTML = `
      <img class="image" src="./images/image.png"">
        <h2 class="nick" id="nick">${data.name}</h2>
      `;

      profil.innerHTML = `
           <img class="user_img" src="${data.avatar_url}" alt="">
           <h1 class="user_name">${data.name}</h1>
           <h2 class="name">${data.login}</h2>
           <h3 class="bio">${data.bio}</h3>
           <h4 class="follows">👥 followers:${data.followers}</h4>
           <h4 class="following">☑️ following:${data.following}</h4>
       `;

      fetch(data.repos_url)
        .then((res) => res.json())
        .then((reposData) => {
          repositories.innerHTML = `
          <h1 class="resp">Repositories:</h1>`;
          reposData.forEach((repo) => {
            repositories.innerHTML += `
              <a href="${repo.html_url}" target="_blank">${repo.name}</a>
            `;
          });
        });
    });

  user_img.style.display = "none";
});
