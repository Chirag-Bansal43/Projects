const parentDiv = document.getElementById("buttons");

parentDiv.addEventListener("click",(e)=>{
    console.dir(e.target);
    const targetButton = e.target;
    const BackofTarget = targetButton.style.backgroundColor;
    console.log(BackofTarget);
    document.body.style.backgroundColor = BackofTarget;
})