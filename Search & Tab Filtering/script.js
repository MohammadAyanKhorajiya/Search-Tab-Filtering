// 👉 આ products નામનો array છે જેમાં ઘણા object છે
// 👉 દરેક object એક product represent કરે છે
// 👉 name = product નું નામ
// 👉 category = કઈ category માં આવે છે
// 👉 icon = emoji icon

const products = [
    { name: "Apple", category: "fruits", icon: "🍎" },
    { name: "Coffee", category: "beverages", icon: "☕" },
    { name: "Carrot", category: "vegetables", icon: "🥕" },
    { name: "Cake", category: "desserts", icon: "🍰" },
    { name: "Popcorn", category: "snacks", icon: "🍿" },
    { name: "Banana", category: "fruits", icon: "🍌" },
    { name: "Broccoli", category: "vegetables", icon: "🥦" },
    { name: "Tea", category: "beverages", icon: "🍵" },
    { name: "Cupcake", category: "desserts", icon: "🧁" },
    { name: "Pizza", category: "snacks", icon: "🍕" }
    // 👉 બાકીના પણ એ જ structure છે
];


// 👉 HTML માંથી .cards-grid class વાળો div select કરીએ છીએ
// 👉 અહીં cards dynamically add થશે
const cardsGrid = document.querySelector(".cards-grid");

// 👉 બધા tab button select કરીએ છીએ
const tabs = document.querySelectorAll(".tab");

// 👉 search input select કરીએ છીએ
const searchInput = document.querySelector(".search-input");

// 👉 result count બતાવતો div select કરીએ છીએ
const resultsInfo = document.querySelector(".results-info");

// 👉 હાલમાં કઈ category select છે એ track કરવા variable
let currentCategory = "all";


// 👉 આ function filtered products screen પર display કરે છે
function displayProducts(filteredProducts) {

    // 👉 પહેલા grid ખાલી કરી દઈએ
    cardsGrid.innerHTML = "";

    // 👉 જો filteredProducts ખાલી હોય તો
    if(filteredProducts.length === 0){

        // 👉 No products found બતાવો
        cardsGrid.innerHTML = `<div class="empty">No products found</div>`;

        // 👉 result info update કરો
        resultsInfo.innerText = "Showing 0 products";
        return;
    }

    // 👉 દરેક product માટે loop ચલાવો
    filteredProducts.forEach(product => {

        // 👉 નવું div બનાવો
        const card = document.createElement("div");

        // 👉 એને card class આપો
        card.className = "card";

        // 👉 અંદરનું HTML structure add કરો
        card.innerHTML = `
        <div class="card-icon">${product.icon}</div>
        <div class="card-name">${product.name}</div>
        <div class="card-category">${product.category}</div>
        `;

        // 👉 card ને grid માં add કરો
        cardsGrid.appendChild(card);

    });

    // 👉 result info update કરો
    resultsInfo.innerText = 
    `Showing ${filteredProducts.length} of ${products.length} products`;
}


// 👉 આ function filtering logic handle કરે છે
function filterProducts() {

    // 👉 search input માં લખેલું value lowercase માં લો
    let searchValue = searchInput.value.toLowerCase();

    // 👉 products array પર filter method ચલાવો
    let filtered = products.filter(product => {

        // 👉 category match થાય છે કે નહીં check કરો
        let matchCategory =
        currentCategory === "all" ||
        product.category === currentCategory;

        // 👉 name search value સાથે match થાય છે કે નહીં check કરો
        let matchSearch =
        product.name.toLowerCase().includes(searchValue);

        // 👉 બંને condition true હોય તો return true
        return matchCategory && matchSearch;
    });

    // 👉 filtered result display કરો
    displayProducts(filtered);
}


// 👉 દરેક tab માટે click event add કરો
tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        // 👉 પહેલા બધા tab માંથી active remove કરો
        tabs.forEach(t => t.classList.remove("active"));

        // 👉 જે tab click થયું તેને active આપો
        tab.classList.add("active");

        // 👉 datasetમાંથી category value લો
        currentCategory = tab.dataset.category;

        // 👉 filtering ફરીથી run કરો
        filterProducts();
    });

});


// 👉 search input માં typing થાય ત્યારે filtering run કરો
searchInput.addEventListener("input", filterProducts);


// 👉 page load થાય ત્યારે બધા products બતાવો
displayProducts(products);