// Delivery System


let destination = ["lagos", "ibadan"]


const packageWeight = 7;
const destinationZone = destination[Math.floor(Math.random() * destination.length)];
const cost = 1000;



const Buy = () => {
  if (destinationZone == "ibadan") {
    let newCost = cost + 5000;
    console.log(newCost);
    
   handlePurchase(newCost)

  } else if (destinationZone == "lagos") {
    let newCost = cost + 1000;
    console.log(newCost);

    
    handlePurchase(newCost)
  }
};



const handlePurchase = (newCost, newTotal, Fal) => {
    if (packageWeight > 5) {
      let additonalCost = 1500;
      console.log(additonalCost);

      const total = newCost + additonalCost;
      console.log(total);

      
        const deliveryArray = ['true', 'false']
      let isExpressDelivery = Math.floor(Math.random() * deliveryArray.length)

      if (isExpressDelivery == true) {
         newTotal = total * 1.5
            Fal = 'Plus fast delivery'
      } else {
         newTotal = total
         Fal = 'Minus fast delivery'
        console.log(Fal)
       
      }

      console.log(
        `the total shipping cost for your ${packageWeight}kg Package to ${destinationZone} is $${newTotal} ${Fal}`,
      );
    }
}


Buy();
