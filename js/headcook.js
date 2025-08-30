// headcook.js
// Head cook sees catering orders

function viewCateringOrders() {
  db.collection("cateringOrders").get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        console.log("Catering Order:", doc.data());
      });
    });
  logAction(auth.currentUser.email, "Viewed Catering Orders");
}
