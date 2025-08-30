// supervisor.js
// Supervisor checks stationery orders

function viewStationeryOrders() {
  db.collection("stationeryOrders").get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        console.log("Stationery Order:", doc.data());
      });
    });
  logAction(auth.currentUser.email, "Viewed Stationery Orders");
}
