import heroImg from "../assets/images/color-image.jpg";

export default function (parent) {
	const hero = document.createElement("img");
	hero.src = heroImg;
	hero.classList.add("home-hero");
	parent.appendChild(hero);

	const descContainer = document.createElement("div");
	descContainer.classList.add("desc-container");

	const descTitle = document.createElement("h1");
	descTitle.textContent = "Restaurant Name";
	descContainer.appendChild(descTitle);

	const descP1 = document.createElement("p");
	descP1.textContent =
		"Initial description of the restaurant. Whatever should be told to make any viewer of the page become a customer.";
	descContainer.appendChild(descP1);

	const descP2 = document.createElement("p");
	descP2.textContent =
		"A second description section about the restaurant. Follow up information about what could be interesting to know.";
	descContainer.appendChild(descP2);

	parent.appendChild(descContainer);
}
