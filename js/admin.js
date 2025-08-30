// admin.js
// Admin functions: Add/Edit/Delete items

function addMenuItem(type, name) {
  db.collection("menu").add({
    type: type,
    name: name
  }).then(() => {
    logAction(auth.currentUser.email, `Added ${type} item: ${name}`);
  });
}

function deleteMenuItem(id) {
  db.collection("menu").doc(id).delete()
    .then(() => logAction(auth.currentUser.email, `Deleted item ${id}`));
}
