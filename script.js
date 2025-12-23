// // button ko pakra
// let button = document.getElementById("btn")

// // button par click event lagaya
// button.addEventListener("click", function () {

//     // input ki value li
//     let n = Number(document.getElementById("num").value)

//     // result div pakra
//     let resultDiv = document.getElementById("result")

//     // purana result clear kiya
//     resultDiv.innerHTML = ""

//     // loop se table generate ki
//     for (let i = n; i <= n * 10; i = i + n) {
//         resultDiv.innerHTML += i + "<br>"
//     }

// })

let btn = document.querySelector("button")

btn.addEventListener("click", function () {
    let n = parseInt(document.querySelector("input").value);

    let result = document.querySelector(".result");

    result.innerHTML=""

    for(let i=n; i<=n*10; i=i+n){
        result.innerHTML+=i+"<br>"
    }

})

