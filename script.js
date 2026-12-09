const menu = [
{cat:"Coffee",items:[["Latte",259,"Espresso, steamed milk and a soft cap of foam."],["Espresso",199,"A concentrated speciality Arabica shot."],["Cappuccino",249,"Espresso with steamed milk and airy foam."],["Cafe Caramelo",319,"Espresso, steamed milk and rich caramel."],["Flat White",259,"Long espresso with silky microfoam."],["Mocha",299,"Espresso, chocolate and milk."],["Iced Latte",269,"Espresso and chilled milk over ice."],["Date Coffee",299,"Iced coffee sweetened with date syrup."],["Classic Cold Brew",269,"Slow-steeped Arabica, served chilled."],["Citrus Cold Brew",279,"Cold brew with a bright citrus lift."],["Cold Coffee",349,"Greedy's blended Arabica with milk and ice cream."]]},
{cat:"Tea & Matcha",items:[["Green Tea",169,"Himalayan green tea."],["Chamomile Tea",169,"A gentle floral infusion."],["Hibiscus Rose Tea",179,"Floral rose meets tart hibiscus."],["Apple Mint Iced Tea",259,"Chilled tea, apple and mint."],["Strawberry Matcha",379,"Earthy matcha with sweet strawberry."],["Blueberry Matcha",389,"Matcha with fruity blueberry."]]},
{cat:"Breakfast & Bowls",items:[["Boiled Eggs Platter",339,"Boiled eggs with sourdough toast."],["Scrambled Eggs",349,"Soft, creamy eggs cooked in butter."],["Healthy Bowl Veg",349,"Chickpeas, vegetables, corn and olives."],["Healthy Bowl Chicken",369,"Grilled chicken, vegetables and lemon dressing."],["Mushroom Open Toast",299,"Sourdough, sautéed mushrooms and feta."]]},
{cat:"Sandwiches",items:[["Smoked Chicken Croissant Sandwich",329,"Flaky butter croissant with smoked chicken."],["Peri Peri Chicken Sandwich",399,"Peri-peri chicken and chipotle sauce."],["Pesto Grilled Veg Sandwich",389,"Grilled vegetables and basil pesto."],["Paneer Tikka Sandwich",359,"Smoky paneer, mint and tandoori mayo."],["Chicken Tikka Sandwich",359,"Chicken tikka with fresh vegetables."],["Veg Burger",349,"Paneer patty in a brioche bun."]]},
{cat:"Pasta",items:[["Pesto Pasta",469,"Basil pesto, garlic, Parmesan and olive oil."],["Arrabbiata Pasta",469,"Tomato, garlic and chilli."],["Alfredo Pasta (Veg)",489,"Creamy béchamel sauce."],["Mushroom Ragu Pasta",489,"Creamy mushroom ragu and Parmesan."],["Chicken Pesto Pasta",529,"Chicken tossed in basil pesto."],["Chicken Aglio Olio",549,"Garlic, olive oil, chilli and herbs."]]},
{cat:"Bakery & Desserts",items:[["Chocolate Croissant",279,"Flaky butter pastry with Belgian chocolate."],["Almond Croissant",279,"Almond cream and toasted almonds."],["Cinnamon Rolls",249,"Soft rolls with buttery cinnamon sugar."],["Rich Chocolate Cookie",189,"Belgian chocolate, crisp edge and soft centre."],["Japanese Cheesecake",839,"Light, airy Japanese-style cheesecake."],["Tiramisu Cake",1139,"Coffee-soaked sponge and mascarpone mousse."],["Banoffee Tart",259,"Caramelised banana and toffee."],["Lemon Blueberry Cheesecake",299,"Baked blueberry cheesecake with lemon."]]}
];

const tabs = document.getElementById("menuTabs");
const itemsBox = document.getElementById("menuItems");
const categoryTitle = document.getElementById("menuCategory");

function showMenu(category) {
  const chosen = menu.find(group => group.cat === category) || menu[0];
  categoryTitle.textContent = chosen.cat;
  itemsBox.innerHTML = chosen.items.map(item => `
    <div class="dish">
      <div><h3>${item[0]}</h3><p>${item[2]}</p></div>
      <b>₹${item[1]}</b>
    </div>
  `).join("");
  [...tabs.querySelectorAll("button")].forEach(button => {
    button.classList.toggle("active", button.dataset.category === chosen.cat);
  });
}

menu.forEach(group => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.category = group.cat;
  button.textContent = group.cat + "  ↗";
  button.addEventListener("click", () => showMenu(group.cat));
  tabs.appendChild(button);
});
showMenu("Coffee");

const toggle = document.getElementById("mobileToggle");
const nav = document.getElementById("navLinks");
toggle.addEventListener("click", () => nav.classList.toggle("show"));
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("show"));
});
