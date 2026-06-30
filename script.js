const formEl = document.getElementById("user-form");

const userpasword = document.querySelector("#password");
const eyeEl = document.querySelector(".eye");
const tabbleEl = document.querySelector("tbody");

import { users } from "./data.js";

formEl.addEventListener("submit", (e) => {
  e.preventDefault(); //sahifa yangilanib ketishini oldini oladi
  const formData = new FormData(formEl);
  let user = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name: formData.get("name"),
    lastname: formData.get("lastname"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  users.push(user);
  updateUi(users);
  formEl.reset();
});
eyeEl.addEventListener("click", () => {
  userpasword.setAttribute("type", "text");
});

window.deleteuser = function (id) {
  let newusers = users.filter((user) => user.id != id);
  updateUi(newusers);
};

function updateUi(arr) {
  tabbleEl.innerHTML = "";
  arr.forEach((item) => {
    let { id, name, lastname, email, password } = item;
    tabbleEl.innerHTML += `  <tr>
            <td>${id}</td>
            <td>${name}</td>
            <td>${lastname}</td>
            <td>${email}</td>
            <td>${password}</td>
            <td><button onclick="deleteuser(${id})">edit</button></td>
            <td><button>delete</button></td>
          </tr>`;
  });
}
updateUi(users);
