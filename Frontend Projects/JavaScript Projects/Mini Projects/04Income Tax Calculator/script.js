const form = document.querySelector("form");
const IncomeEle = document.querySelector("#income");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let Tax = 0;
    const income = parseInt(IncomeEle.value); 
    // console.log(typeof IncomeEle.value); // output came in form of string
    if(income <= 1200000){
        Tax = 0;
    }
    else if(income <= 1600000){
        Tax = (income-1200000)*0.15;
    }
    else if(income <= 2000000){
        Tax = (400000*0.15 + (income-1600000)*0.2);
    }
    else if(income<= 2400000){
        Tax = (400000*0.15 + 400000*0.2 + (income-2000000)*0.25);
    }
    else{
        Tax = (400000*0.15 + 400000*0.2 + 400000*0.25 + (income-2400000)*0.3);
    }

    document.querySelector("#Tax").textContent = `Tax : Rs.${Tax}`;
})
