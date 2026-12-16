// Koszt kupionych usług netto: stary bilet zastępuje nowy, zwrot nie jest nowym kosztem.
function paymentSplit(flights, railJPY, rate, plannedTotal) {
 const paid = flights + railJPY.reduce((sum,n)=>sum+n,0)*rate;
 return {paid, remaining:Math.max(0,plannedTotal-paid), belowPaid:plannedTotal<paid};
}
module.exports={paymentSplit};
