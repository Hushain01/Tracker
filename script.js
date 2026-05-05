var total = 0;

var addBtn = document.getElementById("addBtn");
var itemName = document.getElementById("itemName");
var itemAmount = document.getElementById("itemAmount");
var expenseList = document.getElementById("expenseList");
var totalDisplay = document.getElementById("totalDisplay");

addBtn.onclick = function() {
    var name = itemName.value;
    var amount = itemAmount.value;

    if(name == "" || amount == "") {
        alert("Please fill both fields!");
        return;
    }

    var div = document.createElement("div");
    div.className = "list-item";
    div.innerHTML = "<span>" + name + "</span> <span>₹" + amount + "</span>";
    
    expenseList.appendChild(div);

    total = total + parseFloat(amount);
    totalDisplay.innerText = total;

    itemName.value = "";
    itemAmount.value = "";
};