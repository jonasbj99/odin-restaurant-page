import placholderImg from "../assets/images/placeholder-image.jpg";
import burgerImg from "../assets/images/burger-placeholder.jpg";
import pizzaImg from "../assets/images/pizza-placeholder.jpg";

const foodArr = [
	{
		name: "Burger",
		desc: "Description of burger",
		img: burgerImg,
	},
	{
		name: "Pizza",
		desc: "Description of pizza, actually a super duper long description. It is important to test the structural integrity of the design, when it is under a lot of pressure.",
		img: pizzaImg,
	},
];

const drinkArr = [
	{
		name: "Soda",
		desc: "Some kind of cola, orange, or whatever soda.",
	},
];

export default function (parent) {
	const menuPage = document.createElement("div");
	menuPage.classList.add("menu-page");

	createMenuList(foodArr, "Food", menuPage);
	createMenuList(drinkArr, "Drinks", menuPage);

	parent.appendChild(menuPage);
}

function createMenuList(arr, title, container) {
	const menuList = document.createElement("div");
	menuList.classList.add("menu-list");

	const menuTitle = document.createElement("h1");
	menuTitle.textContent = title;
	menuList.appendChild(menuTitle);

	arr.forEach((item) => {
		const menuItem = document.createElement("div");
		menuItem.classList.add("menu-item");

		const itemInfo = document.createElement("div");
		itemInfo.classList.add("menu-item-info");

		const itemName = document.createElement("h2");
		itemName.textContent = item.name;
		itemInfo.appendChild(itemName);
		const itemDesc = document.createElement("p");
		itemDesc.textContent = item.desc;
		itemInfo.appendChild(itemDesc);

		menuItem.appendChild(itemInfo);

		const itemImg = document.createElement("img");
		itemImg.src = item.img || placholderImg; // Use placeholder if object has no image
		menuItem.appendChild(itemImg);

		menuList.appendChild(menuItem);
	});

	container.appendChild(menuList);
}
