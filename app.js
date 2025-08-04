// Assignment
// total earning
// Name : Budget (remove btn)
// add more & calculate btn
// total expenses
// Amount left

function displayExpenses() {

    const expenseDatas = JSON.parse(localStorage.getItem("expenses"))
    const newData = JSON.parse(localStorage.getItem("newData"))
    let html = ''
    
    for(let each in expenseDatas){
        html = html + `<div class="input-box">
                    <input class="single-box expense" type="text" placeholder="Input your budget name" value="${each}">
                    <input class="single-box budget" type="number" placeholder="$0.00" value="${expenseDatas[each]}">
                    <button onclick="deleteInput(this)" class="remove"><span class="fas fa-trash"></span></button>
                </div>`
    }

   

    document.querySelector(".input-container").innerHTML = html

    document.querySelector(".cards").innerHTML = `<div class="total-card red">
                    <p>Total expenses</p>
                    <div class="p total"> <span class="bold" onchange="sumBudget()">${newData["new"][0]}</span> </div>
                </div>
                
                <div class="total-card yellow">
                    <p>Amount remaining</p>
                    <div class="p amount-left"><span class="bold" onchange="sumBudget()">${newData["new"][1]}</span> </div>
            </div>`

    document.querySelector(".show-earning").innerHTML =  `<div class="earning">
                <input id="earning" onchange="sumBudget()" value="${newData["new"][2]}" type="number" placeholder="Input your total income">
                <div class=" error"></div>
            </div>`

}

displayExpenses()

function addBudget() {
    let newInput = document.createElement("div");
    newInput.classList.add("input-box")
    newInput.innerHTML = `<input class="single-box expense" type="text" placeholder="Input your budget name">
                    <input class="single-box budget" onchange="sumBudget()" type="number" placeholder="$0.00">
                    <button onclick="deleteInput(this)" class="remove"><span class="fas fa-trash"></span></button>`
    document.querySelector(".input-container").appendChild(newInput);
}

function deleteInput(remove) {
    remove.closest(".input-box").remove()
}


function sumBudget() {
    let budgets = document.querySelectorAll(".budget");
    let theexpense = document.querySelectorAll(".expense");

    let earning = document.getElementById("earning").value;
    let total = document.querySelector(".bold");
    let amountLeft = document.querySelector(".amount-left")
    let error = document.querySelector(".error")


    const expenseData = {}
    const textData = {}
    for(let i=0; i<theexpense.length; i++){
        expenseData[theexpense[i].value] = budgets[i].value
    }
    textData["new"] = [total.textContent, amountLeft.textContent, earning]
    // for(let i=0; i<total.length; i++){
    //     textData["new"] = [total[i].value, amountLeft[i].value]
    // }


    localStorage.setItem("expenses", JSON.stringify(expenseData))
    localStorage.setItem("newData", JSON.stringify(textData))


    
    
    let totalBudget = 0;
    for(let budget of budgets) {
        budget.value == "" ? budget.value = 0 : budget.value
        totalBudget = parseInt(budget.value) + totalBudget


        if(earning == "" || earning == 0 || budget.value == ""){
            error.textContent = "Please input your total income"
            amountLeft.textContent = `0`
            total.textContent = `0`
        } else {
            error.textContent = ``
            total.textContent = `$${totalBudget}`
            amountLeft.textContent = `$${earning - totalBudget}`
        }

    }

}

function reset(){
    let earning = document.getElementById("earning");
    let total = document.querySelector(".bold");
    let amountLeft = document.querySelector(".amount-left")
    let budgets = document.querySelectorAll(".budget");
    total.textContent = 0;
    amountLeft.textContent = 0
    earning.value = 0;
    // totalBudget = 0;

    for(let budget of budgets){
        budget.value = 0
    }
}

