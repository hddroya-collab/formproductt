let row = 1;
function insert() {
  const productName = document.getElementById("productName");
  const price = document.getElementById("price");

  if (!productName.checkValidity() || !price.checkValidity()) {
    productName.reportValidity();
    price.reportValidity();

    return;

  }

  const table = document.getElementById("table").querySelector("tbody");
  const newRow = table.insertRow();
  newRow.insertCell(0).innerText = row;
  newRow.insertCell(1).innerText = productName.value;
  newRow.insertCell(2).innerText = price.value;

  row++;
  productName.value = "";
  price.value = "";

};
