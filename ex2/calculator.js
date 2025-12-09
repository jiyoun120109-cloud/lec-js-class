section = document.querySelector("#calculator");
num1 = section.querySelector("input[name='num1']");
num2 = section.querySelector("input[name='num2']");
button = section.querySelector("button");

// button.onclick = function(){
//     console.log(Number(num1.value) + Number(num2.value));
// }

button.onclick = function(){
       result = parseInt(num1.value)+parseInt(num2.value);
       console.log(result);
}



// h2 = window.document.querySelector("main>h2");
// h2.onclick = greeting;

// function greeting(){
//     console.log('Hello World');
// }


