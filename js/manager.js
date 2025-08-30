// manager.js
// Manager can view all bookings

function viewBookings() {
  db.collection("resortBookings").get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        console.log("Booking:", doc.data());
      });
    });
  logAction(auth.currentUser.email, "Viewed Resort Bookings");
}
