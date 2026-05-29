document.body.style.backgroundColor = "black";
document.body.style.color = "white";


const unorderedList = document.querySelector(".first");
console.log(unorderedList);

const arr = ["Milk","Paneer","Tofu","Halwa","Tea"];

// It is a Bad Practice because har ek iteration mein tumhara UI change ho raha ha 
// UI update karne mein bahut calculation lagti ha and time lagta hai So, aase loop hum nahi chalate 
// for(let food of arr){
//     const ListEle = document.createElement("li");
//     ListEle.textContent = food;
//     unorderedList.append(ListEle);
// }


// Appending li elements in fragment. Fragment kuch nahi ha baas agar bahut sare elements ek element mein append karne ho to fragment mein sabko append karke jis element (unordered list) mein append karna hai ek sath kar sakte ha
// const fragment = document.createDocumentFragment();
// for(const food of arr){
//     const ListEle = document.createElement("li");
//     ListEle.textContent = food;
//     fragment.append(ListEle);
// }

// yaha ek baar hi UI mein change hua to this is a good practice
// unorderedList.append(fragment);


// Appending all list element in UI at once without fragment
const arr1 = [];
for(const food of arr){
    const ListEle = document.createElement("li");
    ListEle.textContent = food;
    arr1.push(ListEle);
}

// we can append mutiple nodes at once using multiple arguments in append function
// unorderedList.append(list1,list2);
unorderedList.append(...arr1); // working fine


const heading = document.querySelector("h1");
console.dir(heading);
// One way of applying event listener
// heading.onclick = function(){
//     heading.textContent = "strike is comming";
// }

// adding onclick attribute to html element directly [onclick="ChangingHeading()"]
// function ChangingHeading(){
//     heading.textContent = "strike is comming";
// }

// 3rd and best way of doing because here we can attatch multiple event listener
heading.addEventListener("click",()=>{
    heading.textContent = "strike is comming";
})

heading.addEventListener("dblclick",()=>{
    heading.style.backgroundColor = "blue";
})





