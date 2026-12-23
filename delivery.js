// delivery.js - Calculates the delivery fee and final order total based on order amount, distance, and membership status.
// Rules: Free delivery for members or orders >= 50 GEL. Otherwise, base fee is 3 GEL + 0.5 GEL per km.

// data
const orderTotal = 20;
const distanceKm = 15;
const isMember = false;

// calculation
const baseFee = 3;
const ratePerKm = 0.5;
const calculatedFee = baseFee + distanceKm * ratePerKm;

// decision
 let deliveryFee ;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = calculatedFee;
}

const finalTotal = orderTotal + deliveryFee;


// result
console.log(`For a ${orderTotal} GEL order delivered ${distanceKm} km away (member: ${isMember}), the delivery fee is ${deliveryFee} GEL and the final total is ${finalTotal} GEL.`
)
