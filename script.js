console.log("Hello World!!");
const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies";
let dropDowns= document.querySelectorAll(".dropdown select");
let btn=document.querySelector("button");
let fromCur=document.querySelector(".from select");
let toCur=document.querySelector(".to select");
let msg=document.querySelector(".msg");

const updateFlag = (element) =>{
      let code= element.value;
      let countryCode=countryList[code];
      let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
      let img=element.parentElement.querySelector("img");
      img.src=newSrc;
}

const getExchangeRate= async () =>{
    let amount=document.querySelector(".amount input");
    amtVal=parseFloat(amount.value);
    let URL=`${BASE_URL}/${fromCur.value.toLowerCase()}.json`;
    let response=await fetch(URL);
    if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
}
    let data=await response.json();
   let rate = data[fromCur.value.toLowerCase()]?.[toCur.value.toLowerCase()];//optional chaining operator ?.
      if (rate === undefined) {
            alert(`Exchange rate from ${fromCur.value.toUpperCase()} to ${toCur.value.toUpperCase()} not found.`);
            return;
        }
    let convertedAmt=rate*amtVal;
    msg.innerText=`${amtVal} ${fromCur.value.toUpperCase()} = ${convertedAmt}${toCur.value.toUpperCase()}`;
}

for(let select of dropDowns){
    for(let code in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=code;
        newOption.value=code;
        if(select.name === "from" && code === "USD"){
            newOption.selected="selected";
        }else if(select.name === "to" && code === "PKR"){
            newOption.selected="selected";
        }
            select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    })
}
btn.addEventListener("click", (evt) =>{
    evt.preventDefault();
    getExchangeRate();
})