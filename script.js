let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transactionForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value.trim();
    const date = document.getElementById("date").value;

    if (!description || !category || !date ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    saveData();
    displayTransactions();
    form.reset();
});

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function displayTransactions() {
    const list = document.getElementById("transactionList");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((item) => {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        const li = document.createElement("li");
        li.className = item.type;

        const details = document.createElement("span");

        details.textContent =
            `${item.description} | ${item.category} | ${item.date} | ₹${item.amount}`;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            transactions = transactions.filter(
                transaction => transaction.id !== item.id
            );

            saveData();
            displayTransactions();
        });

        li.append(details, deleteButton);
        list.appendChild(li);
    });

    document.getElementById("income").textContent = `₹${income}`;

    document.getElementById("expense").textContent = `₹${expense}`;

    document.getElementById("balance").textContent =
        `₹${income - expense}`;

    if (transactions.length === 0) {
        list.textContent = "No transactions yet. Add one!";
    }
}

displayTransactions();