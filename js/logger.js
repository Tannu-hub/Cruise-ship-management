// logger.js
// Common logging utility

function logAction(user, action) {
  const logEntry = {
    user: user || "Guest",
    action: action,
    timestamp: new Date().toISOString()
  };

  console.log("LOG:", logEntry);

  // Save to Firestore logs collection
  db.collection("logs").add(logEntry)
    .then(() => console.log("Log saved to Firestore"))
    .catch(err => console.error("Error saving log:", err));
}
