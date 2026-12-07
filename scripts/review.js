const currentyear = document.querySelector("#currentyear")
const lastModified = document.getElementById("lastModified").textContent = document.lastModified;

const today = new Date();

currentyear.innerHTML = today.getFullYear();


const reviewCountElement = document.querySelector("#reviewCounter");
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

reviewCount += 1;
localStorage.setItem("reviewCount", reviewCount);

reviewCountElement.textContent = reviewCount;