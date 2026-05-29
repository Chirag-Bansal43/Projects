document.body.style.backgroundColor = "black";

// const child1 = document.getElementById("child1");
// child1.addEventListener("click",()=>{
//     child1.textContent = "I am clicked";
// })

// If i want to add eventlistener to all the childs of parent div we can apply for of loop
// But applying eventlistener to all the individual child of parent is not required or we can say it is a brute force approach

// const parent = document.getElementById("parent");
// console.dir(parent);
// console.log(parent.children); // isme parent ke sare children ke nodes honge HTML collection ke aandar (parent.children gives HTML Collection)
// It is not optimal approach of adding eventlistener to all the childs of a parent
// for(const child of parent.children){
//     child.addEventListener("click",()=>{
//         child.textContent = "I am clicked";
//     })
// }
// We make it optimal after studing How eventlistner works? and studing about event objects


// How event Listener works? => event Listener works in 3 phases
// Note : Jab bhi koi element pe event trigger hota hai to browser ko pata lag jata hai to exactly iss element pe event trigger hua ha to browser DOM tree ke top (i.e window) se target element tak jata hai (target element matlab jispe humne click kiya ha)
// Iss top se target tak jane ko khete hai capture phase. Target pe pahunch gaye to vo ho gaya Target reached and Jab target se return ho rhe ha DOM tree mein (matlab target element se return hoke upar tak jaa rhe ha) that is called bubble phase
// By default humare event listener ke functions bubble phase mein chalte ha because yaha eventlistener mein callback fxn ke baad ek third argument hota hai jo by default false rheta hai...
// Ye third argument batata hai to humko iss element ke eventlistner fxn ko capture phase mein run karwana hai ya nahi.. If we make this argument true then eventListner fxn will run in capture phase and not run in bubble phase. Ek element ke liye evtListner fxn ek hi baar chalega ya to capture phase mein ya to bubble phase mein
// Aasa samajho jab bhi koi event trigger hua program upar se DOM tree ko dhekta aa raha hai aur har ek element ke liye check kar rha hai whether it has evtListener or not and it's capture phase is true or false . If it's capture phase is on then it will run that parent element eventListener in capture phase itself otherwise if it is false(which is by default maximum times) then vo target element se return aate hue uss parent element ke eventListner fxn ko run karega in bubble phase


// DOM Tree is Like that
/*
    window->document->html->head and body->grandparent->parent->child

    if we click on child element our target element will be child id wala element
*/


// 1. Capture Phase :-> Event listener goes to global element window to target element on which event is triggered(or the clicked element)
// 2. Target Reached :-> Program reached the target element 
// 3. Bubbeling phase :-> Program returning back form target to window

// const grandparent = document.getElementById("grandparent");
// const parent = document.getElementById("parent");
// const child = document.getElementById("child");

// grandparent.addEventListener("click",()=>{
//     console.log("grandparent is clicked");
// },false); // by default capture phase is off so event Listener fxn will run in bubble phase

// parent.addEventListener("click",()=>{
//     console.log("parent is clicked");
// },true); // we made it's capture phase on so, eventListener fxn will run in capture phase , ek baar agar capture phase mein eventlistener fxn chal gaya to bubble phase mein nahi chalega

// child.addEventListener("click",()=>{
//     console.log("child is clicked");
// },false);


// Event object => this event object is very important
/* Jab bhi koi bhi event trigger hota hai to eventListner (chahe kisi ka bhi ho grandparent ka ho, ya parent ka ho, ya child ka ho) sabke eventlistner ke callback function ke parameter mein ek event object aa jata hai jiske aandar vo event se related saari information hoti hai
like e.target mein exactly jis child node pe click hua ha uska node hoga and clientX and clientY mein humare pointer ki location hogi aur type mein vo kis type ka event ha vo hoga aasi bahut saari information iss event object mein hoti ha
*/

// parent.addEventListener("click",(evtObj)=>{
//     console.log(evtObj);
//     console.log("parent is clicked");
// }); 

// child.addEventListener("click",(e)=>{
//     console.log(e);
//     console.log("child is clicked");
// });

// if we click on child then also both child ka and parent ka dono ka evtListener chalega in bubbeling phase. First child ka chalega and then parent ka chalega. and in parent eventObject also evtObj.target property represents child node jispe click hua tha.
// and if we click on parent then child ka eventListner nahi chalega only parent ka chalega and uske evtObj.target mein parent ka hi node hoga

//---------------------------------------------------------
// Now we see how to optimize above problem that is we are applying event Listener to each child of parent 
// we can listen the event on the child element by applying eventListner to only their parent element 
// Using evtObj.target we can apply property on targeted child node using our parent eventListner function

// const parent = document.getElementById("parent");
// console.dir(parent);
// console.log(parent.children); // isme parent ke sare children ke nodes honge HTML collection ke aandar (parent.children gives HTML Collection)
// It is not optimal approach of adding eventlistener to all the childs of a parent
// for(const child of parent.children){
//     child.addEventListener("click",()=>{
//         child.textContent = "I am clicked";
//     })
// }

// optimal approach
// only parent pe eventlistner laga do aur koi bhi child pe click hoga to parent ka eventlistner chalega hi and uska evtObj.target property humko bata degi ki kis child pe click hua ka (basically vo wale child ka node de degi)
// parent.addEventListener("click",(e)=>{
//     //e.target => it gives the child jispe click hua ha
//     e.target.textContent = "I am clicked";
// })


// e.stopPropagation()
// Now If we want that humara program bubble phase mein return na ho baas target ka eventListen karke stop ho jaaye,uske parent ka eventListener fxn na chale then we use this function
// const grandparent = document.getElementById("grandparent");
// const parent = document.getElementById("parent");
// const child = document.getElementById("child");

// grandparent.addEventListener("click",()=>{
//     console.log("grandparent is clicked");
// }); // by default capture phase is off so event Listener fxn will run in bubble phase

// parent.addEventListener("click",()=>{
//     console.log("parent is clicked");
// }); // we made it's capture phase on so, eventListener fxn will run in capture phase , ek baar agar capture phase mein eventlistener fxn chal gaya to bubble phase mein nahi chalega

// child.addEventListener("click",(e)=>{
//     e.stopPropagation();
//     console.log("child is clicked");
// });

// use can remove event listener
// yaha ek hi baar event listen hoga baas
const child = document.getElementById("child");
const handleEvent = ()=>{
    console.log("child is clicked");
    child.removeEventListener("click",handleEvent);
}
child.addEventListener("click",handleEvent);


