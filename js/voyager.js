// voyager.js
// Voyager dashboard actions

function orderCatering(itemName) {
  db.collection("cateringOrders").add({
    item: itemName,
    voyager: auth.currentUser.email,
    status: "Pending"
  });
  logAction(auth.currentUser.email, `Ordered Catering Item: ${itemName}`);
}

function bookResort(type) {
  db.collection("resortBookings").add({
    type: type,
    voyager: auth.currentUser.email,
    status: "Booked"
  });
  logAction(auth.currentUser.email, `Booked Resort: ${type}`);
}
