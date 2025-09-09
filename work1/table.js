// Load products into table
async function loadTable() {
  const res = await fetch("http://localhost:3000/products");
  const products = await res.json();

  let body = document.getElementById("productBody");
  body.innerHTML = "";

  products.forEach(p => {
    let row = `
      <tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.quantity}</td>
        <td>${p.description}</td>
        <td>
          <button onclick="editProduct(${p.id})">Edit</button>
          <button onclick="deleteProduct(${p.id})">Delete</button>
        </td>
      </tr>`;
    body.innerHTML += row;
  });
}

// Loader before showing table
document.getElementById("loader").style.display = "block";
setTimeout(() => {
  document.getElementById("loader").style.display = "none";
  loadTable();
}, 3000);

// Delete product
async function deleteProduct(id) {
  if (confirm("Delete this product?")) {
    await fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" });
    loadTable();
  }
}

// Edit product
async function editProduct(id) {
  const res = await fetch(`http://localhost:3000/products/${id}`);
  const product = await res.json();

  // Fill the form with product data
  document.getElementById("product").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("quantity").value = product.quantity;
  document.getElementById("description").value = product.description;

  // Update when form is saved
  document.getElementById("updateBtn").onclick = async () => {
    await fetch("http://localhost:3000/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: product.id,
        name: document.getElementById("product").value,
        price: parseFloat(document.getElementById("price").value),
        quantity: parseInt(document.getElementById("quantity").value),
        description: document.getElementById("description").value
      })
    });
    loadTable();
  };
}
