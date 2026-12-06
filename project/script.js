const API_URL = "https://fakestoreapi.com/products";

const productContainer = document.getElementById("product-container");
const categorySelect = document.getElementById("category-select");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");


// let allProducts = [];

// Fetch products from the API
async function fetchProducts() {
  loadingMessage.style.display = "block";
  errorMessage.textContent = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    allProducts = await response.json();

    populateCategories(allProducts);
    displayProducts(allProducts);
  } catch (error) {
    console.error(error);
    errorMessage.textContent =
      "Sorry, we could not load the products. Please try again later.";
  } finally {
    loadingMessage.style.display = "none";
  }
}

// Build the dropdown options from the categories in the data
function populateCategories(products) {
  const categories = [...new Set(products.map((product) => product.category))];

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

// Create one product card element
function createProductCard(product) {
  const card = document.createElement("div");
  card.classList.add("product-card");

  const image = document.createElement("img");
  image.classList.add("product-image");
  image.src = product.image;
  image.alt = product.title;
  image.addEventListener("error", () => {
    image.src = FALLBACK_IMAGE;
  }, { once: true });

  const title = document.createElement("h3");
  title.classList.add("product-title");
  title.textContent = product.title;

  const category = document.createElement("p");
  category.classList.add("product-category");
  category.textContent = product.category;

  const price = document.createElement("p");
  price.classList.add("product-price");
  price.textContent = `$${product.price.toFixed(2)}`;

  card.append(image, title, category, price);
  return card;
}

// Clear the container and show the given products
function displayProducts(products) {
  productContainer.innerHTML = "";

  products.forEach((product) => {
    productContainer.appendChild(createProductCard(product));
  });
}

// Filter products when the user changes the category
categorySelect.addEventListener("change", () => {
  const selectedCategory = categorySelect.value;

  if (selectedCategory === "all") {
    displayProducts(allProducts);
  } else {
    const filteredProducts = allProducts.filter(
      (product) => product.category === selectedCategory
    );
    displayProducts(filteredProducts);
  }
});

fetchProducts();