export default function (parent) {
	const aboutPage = document.createElement("div");
	aboutPage.classList.add("about-page");

	const aboutGrid = document.createElement("div");
	aboutGrid.classList.add("about-grid");

	// Title item
	const aboutTitle = document.createElement("div");
	aboutTitle.classList.add("about-title");
	aboutGrid.appendChild(aboutTitle);

	// Description item
	const aboutDesc = document.createElement("div");
	aboutDesc.classList.add("about-desc");
	aboutGrid.appendChild(aboutDesc);

	// Location item
	const aboutLoc = document.createElement("div");
	aboutLoc.classList.add("about-loc");
	aboutGrid.appendChild(aboutLoc);

	// Contact item
	const aboutContact = document.createElement("div");
	aboutContact.classList.add("about-contact");
	aboutGrid.appendChild(aboutContact);

	//[...aboutGrid.children].forEach((child) => child.classList.add("glass"));

	aboutPage.appendChild(aboutGrid);
	parent.appendChild(aboutPage);
}
