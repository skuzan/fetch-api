# 🛒 E-Commerce Product Management – Fetch API Project

A simple **e-commerce product management web app** built with **HTML, CSS, and Vanilla JavaScript (Fetch API)**.  
It connects to the **FakeStore API** to load real product data, demonstrating **CRUD (Create, Read, Update, Delete)** operations through simulated actions.

---

## 🌍 Live Demo (Optional)
> You can open `index.html` directly in your browser or host it via GitHub Pages.

---

## 📚 Learning Goal

This project is designed as a **Fetch API practice assignment**.  
It helps you understand:
- How to fetch remote JSON data (FakeStore API)  
- How to list products dynamically with DOM manipulation  
- How to filter products by category  
- How to simulate `POST`, `PUT`, and `DELETE` requests  

> ⚠️ *All modifications (add/edit/delete) are simulated; FakeStore API doesn’t persist data.*

---

## 🧩 Features

- 🔄 Fetches and displays all products dynamically  
- 📂 Loads categories and allows category-based filtering  
- ➕ Add new product simulation (via POST)  
- ✏️ Edit and 🗑️ delete buttons prepared for full CRUD learning  
- 🎨 Responsive card-based layout with custom CSS  
- 💬 Informative messages and alert boxes for validation  
- 🧠 Simple, well-structured learning example using only Fetch API  

---

## 🗂️ File Structure

/
├── index.html     # Main UI – page layout and structure
├── style.css      # All design and styling
└── script.js      # Logic for fetching, filtering, and adding products

---

## ⚙️ Technologies Used

- HTML5  
- CSS3 (Custom layout, responsive design)  
- JavaScript (ES6 Fetch API)  
- [FakeStore API](https://fakestoreapi.com/)  

---

## 💡 How It Works

### 1. Fetch All Products
When the page loads, it automatically fetches all products from FakeStore API:
```js
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => list all products);

  2. Fetch and Display Categories

Loads category list for filtering:

fetch("https://fakestoreapi.com/products/categories")

3. Filter by Category

Selecting a category updates the product list instantly:
categoryFilter.addEventListener("change", () => { ... });

4. Add New Product (Simulated)

Form input validation → POST request → dynamically added card:

fetch("https://fakestoreapi.com/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(newProduct)
})

5. Edit / Delete Buttons

Buttons are created dynamically for every product.
These can later be extended to perform real PUT and DELETE requests.

🧠 Example UI Flow
	1.	Choose “📂 Refresh Categories”
	2.	Select a category or click “🔄 Load All Products”
	3.	Add a new product using the “➕ Add New Product” form
	4.	Check the simulated card appearing with an orange border
	5.	Explore browser console to inspect fetched data

🪄 Key Functions (script.js)

Function	Description
loadProducts()	Fetches and lists all products
loadFilterCategories()	Loads all category names for filter dropdown
loadCategories()	Filters products by selected category
listProduct(product)	Dynamically creates product card in DOM
addNewProduct()	Simulates adding a new product
showApiInfo()	Logs raw API response for learning

🎨 UI & Styling Highlights (style.css)
	•	Light pastel background (#f5f5f5)
	•	Card-style product boxes with shadows and rounded corners
	•	Category badges
	•	Form with blue theme (#007bff)
	•	“Simulated product” highlight: orange border and pale background
	•	Clean, minimal typography using Arial, sans-serif

🧪 Example FakeStore Product Object

{
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest.",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
}

🧭 Future Improvements
	•	Implement PUT (edit) and DELETE (remove) requests
	•	Add loading spinners and success/error message boxes
	•	Include search bar for quick product filtering
	•	Responsive design improvements for mobile screens
	•	Save and retrieve simulated products via localStorage