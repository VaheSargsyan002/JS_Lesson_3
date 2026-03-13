import { increment, reset } from "./counter.js";

const incrbtn = document.querySelector("#increment");
const resbtn = document.querySelector("#reset");
const counter = document.getElementById("count");

const jsForm = document.querySelector("#js-form");
const nameInput = document.querySelector("#name");

const errorMsg = document.querySelector("#error-msg");
const successMsg = document.querySelector("#success-msg");

incrbtn.addEventListener("click", () => {
    counter.textContent = increment();
});

resbtn.addEventListener("click", () => {
    counter.textContent = reset();
});

jsForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = nameInput.value.trim();

  if (username.length < 3) {

    errorMsg.textContent = "Error: Please enter at least 3 characters";
    errorMsg.className = "text-error";
    errorMsg.style.color= 'red';
    successMsg.textContent = "";

  } else {

    successMsg.textContent = `Welcome, ${username}!`;
    errorMsg.textContent = "";
    nameInput.value = "";

  }
});

