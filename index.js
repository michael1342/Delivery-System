// Delivery System

const packageWeight = document.getElementById('pW')
const cost = 1000;
const btn = document.getElementById('btn');
const express = document.getElementById('express')
const ibadan = document.getElementById('ibadan')
const lagos = document.getElementById('lagos')
//const nullOption = document.getElementById('null')
const result = document.getElementById('result');

const destinationZone = document.getElementById('select')

/* 
destination.addEventListener('change', (e) => {
    destinationZone = e.target.value
    console.log(destinationZone)
}) */


/* let destination = ["lagos", "ibadan"]


const packageWeight = 4;
const destinationZone = destination[Math.floor(Math.random() * destination.length)];
const cost = 1000;
 */


const Buy = () => {
  if (destinationZone.value == "ibadan") {
    let newCost = cost + 5000;
    console.log(newCost);
    
   handlePurchase(newCost)

  } else if (destinationZone.value == "lagos") {
    let newCost = cost + 1000;
    console.log(newCost);

    
    handlePurchase(newCost)
  }

  if (destinationZone.value == '') {
    console.log("Please select a destination")
    result.textContent = "Please select a destination"
  }

  if (packageWeight.value == null || packageWeight.value == '')  {
    console.log("Please enter a package weight")
    result.textContent = "Please enter a package weight"
  }
};




const handlePurchase = (newCost, newTotal, Fal) => {
    if (packageWeight.value > 5) {
      let additonalCost = 1500;
      console.log(additonalCost);

      const total = newCost + additonalCost;
      console.log(total);

      
        //const deliveryArray = ['true', 'false']
     let isExpressDelivery = express.checked

      if (isExpressDelivery == true) {
         newTotal = total * 1.5
            Fal = 'Plus fast delivery'
      } else {
         newTotal = total
         Fal = 'Minus fast delivery'
        console.log(Fal)
        
        }

      console.log(
        `the total shipping cost for your ${packageWeight.value}kg Package to ${destinationZone.value} is $${newTotal} ${Fal}`,
      );

      result.textContent = `the total shipping cost for your ${packageWeight.value}kg Package to ${destinationZone.value} is $${newTotal} ${Fal}`
    } else {
      let additonalCost = 0;
      console.log(additonalCost);

      const total = newCost + additonalCost;
      console.log(total);

      
        //const deliveryArray = ['true', 'false']
      let isExpressDelivery = express.checked

      if (isExpressDelivery == true) {
         newTotal = total * 1.5
            Fal = 'Plus fast delivery'
      } else {
         newTotal = total
         Fal = 'Minus fast delivery'
        console.log(Fal)
       
      }

      console.log(
        `the total shipping cost for your ${packageWeight.value}kg Package to ${destinationZone.value} is $${newTotal} ${Fal}`,
      );

      result.textContent = `the total shipping cost for your ${packageWeight.value}kg Package to ${destinationZone.value} is $${newTotal} ${Fal}`
    }
}


btn.addEventListener('click', () => {
    Buy();
})

