const inputslider=document.querySelector(".slider");
const passworddisplay=document.querySelector(".Display");
const seekbardisplay=document.querySelector("[data-lenghtNumber]");
const  uppercasecheck=document.querySelector("#UpperCase");
const passLength=document.querySelector(".Length");
const  lowercasecheck=document.querySelector("#LowerCase");
const  numbercheck=document.querySelector("#Number");
const symbolCheck = document.querySelector("#Symbol");
const     indicator=document.querySelector("[data-indicator]");
const passwordGenerator=document.querySelector(".Generator")
const copymsg=document.querySelector("[data-copymsg]");
const copybtn=document.querySelector("#copy");
const allcheckbox=document.querySelectorAll("input[type=checkbox]");
const symbols = '#$%^&*()_+-=[]{}|;:" .<> /? ~ `';

let password="";
let passwordLength=10;
let checkCount=0;
handleSlider()

setindictor("#ccc");

function handleSlider() {
    inputslider.value = passwordLength;
    seekbardisplay.textContent = passwordLength;

    const min = Number(inputslider.min);
    const max = Number(inputslider.max);

    const percent = ((passwordLength - min) * 100) / (max - min);
    inputslider.style.backgroundSize = `${percent}% 100%`;
}

function setindictor(color){
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;


}
function getRndInteger(min, max){
    return Math.floor(Math.random() * (max - min)) + min;
}

    


function generateRandomNumber(){
    return getRndInteger(0,9);
}
function generateUpperCase(){
    return String.fromCharCode(getRndInteger(65,91));
}
function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123));
}
function generateSymbol(){
    const rndSymbol = getRndInteger(0, symbols.length);
    return symbols.charAt(rndSymbol);
}

     
 
 function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSymbol = false;

    if (uppercasecheck.checked) hasUpper = true;
    if (lowercasecheck.checked) hasLower = true;
    if (numbercheck.checked) hasNumber = true;
    if (symbolCheck.checked) hasSymbol = true;

    if (hasUpper && hasLower && (hasNumber || hasSymbol) && passwordLength >= 8) {
        setindictor("#0f0");
    } 
    else if ((hasUpper || hasLower) && (hasNumber || hasSymbol) && passwordLength >= 6) {
        setindictor("#ff0");
    } 
    else {
        setindictor("#f00");
    }
}

                
                

            function handelCheckBoxChange(){
                checkCount=0;
        allcheckbox.forEach((checkbox)=>
        {
            if(checkbox.checked)

                checkCount++
        });

             if(passwordLength < checkCount){
                passwordLength = checkCount;
                handleSlider();
            }

        }
            allcheckbox.forEach((checkbox) =>{
                checkbox.addEventListener('change', handelCheckBoxChange);
            })

    
            function shufflePassword(array){
                
//Fisher Yates Method   
for(let i= array.length-1; i> 0; i--){

    const j=Math.floor(Math.random() * (i+1));
    const temp= array[i];
    array[i]=array[j];
    array[j] = temp;

}

let str= "";
array.forEach((el) =>(str += el)) ;
return str;



            }
           
        



         async  function copyclip(){
            try{
          await  navigator.clipboard.writeText(passworddisplay.value)
          copymsg.innerText="Copied";
            }
            catch(e){
                copymsg.innerText = "failed";

            }
copymsg.classList.add("active");
setTimeout(()=>{
    copymsg.classList.remove("active");


},1500);
         }

         console.log("copy");


         inputslider.addEventListener('input',(e)=>{
            passwordLength=e.target.value;
            handleSlider();

         })

         copybtn.addEventListener('click', ()=> {
            if(passworddisplay.value)
            copyclip();
         })

         passwordGenerator.addEventListener('click' , ()=>{
            if(checkCount==0) return;
            if(passwordLength < checkCount){
                passwordLength=checkCount;
                handleSlider();
            }
            console.log("copy");

            password= "";

            // if(uppercase.checked){
            //     password+=generateUpperCase();
            // }
            
            //   if(lowercase.checked){
            //     password+=generateLowerCase();
            // }
            
            //   if(number.checked){
            //     password+=generateRandomNumber();
            // }
            
            //   if(symbol.checked){
            //     password+=generateSymbol();
            // }
            
            let funcArr = [];

if (uppercasecheck.checked)
    funcArr.push(generateUpperCase);

if (lowercasecheck.checked)
    funcArr.push(generateLowerCase);

if (numbercheck.checked)
    funcArr.push(generateRandomNumber);

if (symbolCheck.checked)
    funcArr.push(generateSymbol);


              for(let i=0; i<funcArr.length; i++){
                password+= funcArr[i]();
              }

                       console.log("mst");


for(let i=0; i<passwordLength-funcArr.length; i++){
  let randIndex= getRndInteger(0,funcArr.length);
  password+=funcArr[randIndex](); 


}
password = shufflePassword(Array.from(password));
passworddisplay.value = password

console.log("ui");
calcStrength();


            
            
         });
                 
