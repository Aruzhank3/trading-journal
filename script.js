let total = 0;

function addTrade() {

    let pair = document.getElementById("pair").value;
    let profit = Number(document.getElementById("profit").value);
    let note = document.getElementById("note").value;

    let tradeList = document.getElementById("tradeList");

    let newTrade = document.createElement("li");

    let currentDate = new Date().toLocaleString();

    if (profit > 0) {
        newTrade.style.color = "lime";
    } else {
        newTrade.style.color = "red";
    }

    newTrade.innerHTML =
        pair + " : " + profit + "$" +
        "<br>" +
        "Note: " + note +
        "<br>" +
        currentDate;

    let deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";

    deleteButton.onclick = function () {
        newTrade.remove();

        total -= profit;

        document.getElementById("totalBalance").innerText =
            "Total Balance: " + total + "$";

        localStorage.setItem("trades", tradeList.innerHTML);
    };

    newTrade.appendChild(deleteButton);

    tradeList.appendChild(newTrade);

    total += profit;
    document.getElementById("totalBalance").innerText =
        "Total Balance: " + total + "$";

    localStorage.setItem("trades", tradeList.innerHTML);

    document.getElementById("pair").value = "";
    document.getElementById("profit").value = "";
    document.getElementById("note").value = "";
}

window.onload = function () {

    document.getElementById("tradeList").innerHTML =
        localStorage.getItem("trades");
};