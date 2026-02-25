const admin = require("firebase-admin");
const svcAcc = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(svcAcc),
    databaseURL: "firebaseurl"
});

const db = admin.database();
module.exports = db;