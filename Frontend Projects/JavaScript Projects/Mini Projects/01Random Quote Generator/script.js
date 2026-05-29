const arr = ["If you tell the truth, you don't have to remember anything.",
    "Honesty is the first chapter in the book of wisdom.",
    "No legacy is so rich as honesty.",
    "Integrity is telling myself the truth. And honesty is telling the truth to other people.",
    "Whoever is careless with the truth in small matters cannot be trusted with important matters.",
    "A half truth is a whole lie.",
    "Honesty is more than not lying. It is truth telling, truth speaking, truth living, and truth loving.",
    "The truth is incontrovertible. Malice may attack it, ignorance may deride it, but in the end, there it is.",
    "Every lie is two lies, the lie we tell others and the lie we tell ourselves to justify it.",
    "Truth never damages a cause that is just."
];



// Select any Random Index from array
function RandomIndexGenerator(){
    const RandomIndex = Math.floor(Math.random()*(arr.length));
    const heading = document.querySelector("h1");
    heading.textContent = arr[RandomIndex];
}

const button = document.querySelector("button");
button.addEventListener("click",RandomIndexGenerator);