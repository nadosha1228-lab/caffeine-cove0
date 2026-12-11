const extraMenuItems = [
  // ===== Iced Drinks =====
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
  },
  {
    name: "Iced Spanish Latte",
    description: "Rich espresso poured over cold milk and sweetened condensed milk with ice for a smooth, creamy finish.",
    price: "$16.49",
    img: "./img/menu-3.png"
  },
  {
    name: "Iced Vanilla Cold Brew",
    description: "Slow-steeped cold brew coffee infused with sweet vanilla flavor over fresh ice.",
    price: "$15.49",
    img: "./img/menu-4.png"
  },
  {
    name: "Iced Mocha",
    description: "Chilled espresso blended with cold milk and rich chocolate sauce, served over ice.",
    price: "$16.99",
    img: "./img/menu-5.png"
  },
  {
    name: "Iced Matcha Latte",
    description: "Vibrant ceremonial-grade matcha whisked smooth and poured over cold milk and ice.",
    price: "$16.99",
    img: "./img/menu-6.png"
  },

  // ===== Cupcakes =====
  {
    name: "Chocolate Fudge Cupcake",
    description: "Moist dark chocolate cupcake topped with rich, velvety chocolate buttercream.",
    price: "$7.99",
    img: "./img/menu-7.png"
  },
  {
    name: "Red Velvet Cupcake",
    description: "Soft crimson sponge cupcake finished with smooth, creamy vanilla cream cheese frosting.",
    price: "$8.49",
    img: "./img/menu-8.png"
  },
  {
    name: "Salted Caramel Cupcake",
    description: "Tender caramel cupcake drizzled with rich salted caramel sauce and creamy frosting.",
    price: "$8.49",
    img: "./img/menu-1.png"
  },

  // ===== Bakery & Pastries =====
  {
    name: "Almond Croissant",
    description: "Golden, flaky croissant filled with sweet almond cream and topped with toasted almond flakes.",
    price: "$9.49",
    img: "./img/menu-2.png"
  },
  {
    name: "Cinnamon Roll",
    description: "Warm, soft-baked swirl pastry layered with aromatic cinnamon sugar and drizzled with vanilla glaze.",
    price: "$8.49",
    img: "./img/menu-3.png"
  },
  {
    name: "Blueberry Muffin",
    description: "Moist, tender muffin bursting with juicy blueberries and finished with a light sugar crumble.",
    price: "$7.49",
    img: "./img/menu-4.png"
  },

  // ===== Desserts & Savory Bites =====
  {
    name: "Fudgy Chocolate Brownie",
    description: "Rich, dense dark chocolate brownie with a crackly top and a soft, melt-in-your-mouth center.",
    price: "$8.99",
    img: "./img/menu-5.png"
  },
  {
    name: "Lotus Biscoff Cheesecake",
    description: "Creamy cheesecake layered over a spiced biscuit crust and topped with smooth Lotus spread.",
    price: "$10.99",
    img: "./img/menu-6.png"
  },
  {
    name: "Espresso Tiramisu Cup",
    description: "Delicate ladyfingers soaked in bold espresso, layered with velvety mascarpone cream and cocoa powder.",
    price: "$9.99",
    img: "./img/menu-7.png"
  },
  {
    name: "Turkey & Cheese Croissant",
    description: "Warm, flaky butter croissant filled with smoked turkey slices and melted cheddar cheese.",
    price: "$11.49",
    img: "./img/menu-8.png"
  }
];

localStorage.setItem("icedDrinks", JSON.stringify(extraMenuItems));

// ===== ربط فورم الحجز مع PHP و MySQL =====
const reservationForm = document.getElementById("reservationForm");
const formStatus = document.getElementById("formStatus");

if (reservationForm) {
  reservationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = reservationForm.querySelector(".btn-submit");
    const formData = new FormData(reservationForm);

    if (formStatus) {
      formStatus.textContent = "Submitting your reservation...";
      formStatus.style.color = "#333";
    }
    if (submitBtn) {
      submitBtn.disabled = true;
    }

    try {
      const response = await fetch("php/book_table.php", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (formStatus) {
        formStatus.textContent = result.message;
        formStatus.style.color = result.success ? "#1e7e34" : "#b02a37";
      }

      if (result.success) {
        reservationForm.reset();
      }
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = "Network error. Please check XAMPP and try again.";
        formStatus.style.color = "#b02a37";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
      }
    }
  });
}