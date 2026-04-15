import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const logsRef = collection(db, "logs");

export async function addLog(action, user, item) {
  await addDoc(logsRef, {
    action,
    user,
    item,
    time: new Date().toISOString()
  });
}