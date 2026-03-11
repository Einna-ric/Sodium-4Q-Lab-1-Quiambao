const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let userName = PARAMS.get("userName");
    document.getElementById("greetings").innerText = `Hello, ${userName}!`

    let cake = PARAMS.get("cake");
    let haloHalo = PARAMS.get("haloHalo");
    let money = PARAMS.get("money");

    let totalCost = (20*cake)+(30*haloHalo);
    document.getElementById("result").innerText = `Your total is ${totalCost}!`;

    let change = (money-totalCost);
    document.getElementById("change").innerText = `Your change is ${change}!`;

    if(change <0 ){
        document.getElementById("message").innerText = `your money is not enough! `
    }

}
