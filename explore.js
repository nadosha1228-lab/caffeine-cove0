const fallbackItems = [
  {
    name: "Iced Americano",
    description: "Chilled espresso poured over cold water and ice cubes for a crisp, refreshing taste.",
    price: "$13.99",
    img: "./img/menu-1.png"
  },
  {
    name: "Iced Latte",
    description: "Smooth espresso combined with cold milk and ice for a creamy everyday favorite.",
    price: "$15.99",
    img: "./img/menu-2.png"
  }
];

let storedItems = null;
try {
  storedItems = JSON.parse(localStorage.getItem("icedDrinks") || "null");
} catch (err) {
  storedItems = null;
}

const itemsToRender =
  Array.isArray(storedItems) && storedItems.length ? storedItems : fallbackItems;

const container =
  document.getElementById("icedGrid") || document.querySelector(".explore-page .row");

if (container && itemsToRender.length) {
  container.innerHTML = "";

  if (container.classList.contains("row")) {
    const leftCol = document.createElement("div");
    leftCol.className = "col";
    const rightCol = document.createElement("div");
    rightCol.className = "col";

    itemsToRender.forEach((itemData, idx) => {
      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML = `
        <img src="${itemData.img}" alt="${itemData.name}">
        <div class="details">
          <h3>${itemData.name}</h3>
          <p>${itemData.description}</p>
        </div>
        <div class="price">
          <p class="text-primary">${itemData.price}</p>
        </div>
      `;
      (idx % 2 === 0 ? leftCol : rightCol).appendChild(item);
    });

    container.append(leftCol, rightCol);
  } else {
    itemsToRender.forEach((itemData) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-icon">☕</div>
        <div class="card-info">
          <h3>${itemData.name}</h3>
          <p>${itemData.description}</p>
        </div>
        <span class="price">${itemData.price}</span>
      `;
      container.appendChild(card);
    });
  }
}