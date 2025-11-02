const categoryFilter = document.getElementById("categoryFilter");
const newProductForm = document.getElementById("newProductForm");
const newTitle = document.getElementById("newTitle");
const newPrice = document.getElementById("newPrice");
const newDescription = document.getElementById("newDescription");
const newImage = document.getElementById("newImage");
const newCategory = document.getElementById("newCategory");
const message = document.getElementById("message");
const productsElement = document.getElementById("products");

// FONKSİYONLAR
window.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  loadFilterCategories();
  newTitle.focus();
});

//Tüm ürünler

function loadProducts() {
  productsElement.innerHTML = "";
  fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((products) => {
      products.forEach((product) => {
        listProduct(product);
      });
    })
    .catch((error) => console.log("Hata oluştu", error));
}

// Ürün Filtreleme Kategori / Option

function loadFilterCategories() {
  fetch("https://fakestoreapi.com/products/categories")
    .then((response) => response.json())

    .then((categories) => {
      categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
      });
    })
    .catch((error) =>
      console.log("Kategoriler yüklenirken hata oluştu:", error)
    );
}

// Kategori Yenileme

function loadCategories() {
  if (categoryFilter.value === "") {
    loadProducts();
  } else {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((products) => {
        const filteredProducts = products.filter((product) => {
          return product.category === categoryFilter.value;
        });
        productsElement.innerHTML = "";
        filteredProducts.forEach((product) => {
          listProduct(product);
        });
      })
      .catch((error) =>
        console.log("Kategoriler yüklenirken hata oluştu:", error)
      );
  }
}

//Ürün listesi

function listProduct(product) {
  const productContainer = document.createElement("div");
  productContainer.classList.add("product");
  productsElement.appendChild(productContainer);

  const productImg = document.createElement("img");
  productImg.src = product.image;
  productContainer.appendChild(productImg);

  const h3 = document.createElement("h3");
  h3.textContent = product.title;
  productContainer.appendChild(h3);

  const productPrice = document.createElement("p");
  productPrice.textContent = `${product.price}€`;
  productPrice.className = "price";
  productContainer.appendChild(productPrice);

  const description = document.createElement("p");
  description.textContent = product.description;
  description.className = "description";
  productContainer.append(description);

  const productCategory = document.createElement("p");
  productCategory.textContent = product.category;
  productCategory.className = "category";
  productContainer.appendChild(productCategory);

  const editButton = document.createElement("button");
  editButton.textContent = "✏️ Düzenle";
  editButton.className = "edit-btn";
  productContainer.append(editButton);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "🗑️ Sil";
  deleteButton.className = "delete-btn";
  productContainer.append(deleteButton);
}

categoryFilter.addEventListener(`change`, () => {
  if (categoryFilter.value === "") {
    loadProducts();
  }else{

      fetch("https://fakestoreapi.com/products/")
        .then((response) => response.json())
        .then((products) => {
          const filteredProducts = products.filter((product) => {
            return product.category === categoryFilter.value;
          });
          productsElement.innerHTML = "";
          filteredProducts.forEach((product) => {
            listProduct(product);
          });
        })

        .catch((error) => console.log("Hata oluştu", error));
  }
});

function addNewProduct() {
  if (newTitle.value === "") {
    return alert("Ürün adı boş olamaz");
  } else if (newPrice.value === "") {
    return alert("Fiyat alanı boş olamaz");
  } else if (newDescription.value === "") {
    return alert("Açıklama alanı boş olamaz");
  } else if (newImage.value === "") {
    return alert("Ürün resim url boş olamaz");
  } else if (newCategory.value === "") {
    return alert("Kategori seçiniz");
  } else {
    const newProduct = {
      id: 21,
      title: `${newTitle.value}`,
      price: `${newPrice.value}`,
      description: `${newDescription.value}`,
      category: `${newCategory.value}`,
      image: `${newImage.value}`,
      rating: {
        rate: 4.5,
        count: 146,
      },
    };

    fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(newProduct),
    })
      .then((response) => response.json())
      .then((data) => {
        const productDiv = document.createElement("div");
        productDiv.className = "product simulation";
        productDiv.id = `product-${data.id}`;
        productDiv.innerHTML = `
            <img src="${newProduct.image}" alt="${newProduct.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Resim+Yok'">
            <span class="category">${newProduct.category}</span>
            <h3>${newProduct.title}</h3>
            <div class="price">₺${newProduct.price}</div>
            <p style="font-size: 14px; color: #666; height: 60px; overflow: hidden;">${newProduct.description}</p>
            <div>
                <button class="edit-btn" onclick="editProduct(${data.id})">✏️ Düzenle</button>
                <button class="delete-btn" onclick="deleteProduct(${data.id})">🗑️ Sil</button>
            </div>
            <small style="color: orange; display: block; margin-top: 10px;">Yeni eklenen ürün (simülasyon)</small>
        `;
        document.getElementById("products").prepend(productDiv);
        console.log("Neu Product", data);
        alert(`${newProduct.title} başarıyla eklendi.`).catch(
          `${newProduct.title} eklenirken hata oluştu`,
          error
        );
      });

    newTitle.value = "";
    newPrice.value = "";
    newDescription.value = "";
    newImage.value = "";
    newCategory.value = "";
    newTitle.focus();
  }
}

function showApiInfo() {
  fetch("https://fakestoreapi.com/products").then((response) =>
    console.log(console.log(response.json()))
  );
}
