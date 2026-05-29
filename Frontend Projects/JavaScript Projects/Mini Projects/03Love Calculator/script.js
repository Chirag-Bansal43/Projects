const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const BoyEle = document.querySelector("#Boy");
    const GirlEle = document.querySelector("#Girl");
    let cal = (BoyEle.value.length + GirlEle.value.length)**3 % 101;
    const result = document.querySelector("h3");
    result.textContent = `Result : ${cal}% match`;
    result.style.display = "initial";
})
