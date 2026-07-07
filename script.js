const prompt = require('prompt-sync')();
let expenses = [
    { id: 10, title: 'Petrol', amt: 23.99, category: "daily" },
    { id: 1001, title: 'water can', amt: 110.99, category: "weekly" },
    { id: 122, title: 'Rent', amt: 330.99, category: "montly" }
]
var count = expenses.length;
function addExpense(title, amt, category) {
    expenses.push(
        { id: count + 1, title: title, amt: amt, category: category }
    );
}

function displayArr() {
    for (let expense of expenses) {
        console.log(`Expense Id : ${expense.id},
                    Expense Title : ${expense.title},
                    Expense Amount : ${expense.amt},
                    Expense Category : ${expense["category"]}
                    `)
    }
}


addExpense("burger", 14.99, 'food');


function getTotalSpent() {
    let total = expenses.reduce((arr, cur) => {
        return arr + cur.amt;
    }, 0)
    console.log(total.toFixed(0));
}

function getExpenseByCat(category) {
    let catExpense = expenses.filter((value) => {
        if (value.category == category) {
            return true;

        }
        return false;


    })
    for (let expense of catExpense) {

        console.log(`Expense Id : ${expense.id},
                    Expense Title : ${expense.title},
                    Expense Amount : ${expense.amt},
                    Expense Category : ${expense["category"]}`
        )

    }
}

function displaySummary() {
    let formatedlines = expenses.map((value) => {
        return `The ${value.title} costed Rs.${value.amt} for ${value.category} usage.`;
    })

    for (let line of formatedlines) {
        console.log(line);
    }


}

function delExpense(title) {
    expenses = expenses.filter((expense) => {
        if (expense.title == title) {
            return false;
        }
        return true;
    })

}

function main() {
    let running = true;
    
    while (running) {
        console.log("\n=============================");
        console.log("Welcome to Expense Tracker");
        console.log("=============================");
        console.log("Press 1 to Add Expense");
        console.log("Press 2 to Delete Expense");
        console.log("Press 3 to Show All Expenses (Summary)");
        console.log("Press 4 to Search Expense By Category");
        console.log("Press 5 to View Total Bill Amount");
        console.log("Press 0 to Exit");
        console.log("=============================");
        
        let input = prompt("Enter choice: ");

        if (input == "1") {
            console.log("\n--- Add New Expense ---");
            let t = prompt("Enter Title: ");
            let a = parseFloat(prompt("Enter Amount: "));
            let c = prompt("Enter Category: ");
            addExpense(t, a, c);
            console.log(`\n Added "${t}" successfully!`);
        } 
        else if (input == "2") {
            console.log("\n--- Delete Expense ---");
            let t = prompt("Enter exact Title of the expense to delete: ");
            delExpense(t);
            console.log(`\n Processed deletion for: ${t}`);
        } 
        else if (input == "3") {
            console.log("\n--- Showing All Expenses ---");
            displaySummary();
        } 
        else if (input == "4") {
            console.log("\n--- Search By Category ---");
            let catSearch = prompt("Enter target category: ");
            getExpenseByCat(catSearch);
        } 
        else if (input == "5") {
            console.log("\n--- Total Balance Calculation ---");
            getTotalSpent();
        } 
        else if (input == "0") {
            console.log("\nExiting program... Goodbye!");
            running = false;
        } 
        else {
            console.log("\n Invalid Input! Select options 0 through 5.");
        }
    }
}


main();


