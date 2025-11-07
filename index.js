const A=10;
console.log(A);

let marks = 98.00;
console.log(marks);

let x = 10;
console.log(typeof x);

let w =20<10;
console.log(w);



let sum= 5 + 3;
console.log(sum);


  
//  btn.addEventListener('click', function(){
//  console.log("button clicked!");
//  })

 const text = document.getElementById("text");
 const colorButton = document.getElementById("colorBtn");

 colorButton.addEventListener("click",() =>{
  text.style.color = "blue";
  text.style.backgroundColor = "yellow"
 }
)

const bulb = document.getElementById("bulb");
const switchButton = document.getElementById("switchBtn");

switchButton.addEventListener("click", () => {
    if (switchButton.textContent === "Turn On"){
        bulb.src = "https://www.w3schools.com/js/pic_bulbon.gif";
        switchButton.textContent = "Turn off";
    } else {
         bulb.src = "https://www.w3schools.com/js/pic_bulboff.gif";
        switchButton.textContent = "Turn On";
    }
console.log("Clicked ligt");
});

const colorBtn =document.getElementById("backgroundchange");

colorBtn.addEventListener("click", () =>{

const randomColor = '#' + Math.floor(Math.random() * 16777217).toString(16);
document.body.style.background = randomColor;



}
)





