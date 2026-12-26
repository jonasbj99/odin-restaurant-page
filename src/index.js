import { default as home } from "./tabs/home.js";
import { default as menu } from "./tabs/menu.js";
import { default as about } from "./tabs/about.js";

// Elements
const homeBtn = document.getElementById("homeBtn");
const menuBtn = document.getElementById("menuBtn");
const aboutBtn = document.getElementById("aboutBtn");
const contentSection = document.getElementById("content");

// Event listeners
homeBtn.addEventListener("click", () => showContent(home, homeBtn));
menuBtn.addEventListener("click", () => showContent(menu, menuBtn));
aboutBtn.addEventListener("click", () => showContent(about, aboutBtn));

function showContent(tab, btn) {
	contentSection.replaceChildren(); // Clear content
	tab(contentSection);
	setActiveBtn(btn);
}

function setActiveBtn(btn) {
	const navArr = [homeBtn, menuBtn, aboutBtn];
	navArr.forEach((el) => el.classList.remove("active"));

	btn.classList.add("active");
}

showContent(home, homeBtn); // Initial page
