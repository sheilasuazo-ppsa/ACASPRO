import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const inventoryRef = collection(db, "inventory");

// ADD ITEM
export async function addItem(name) {
  await addDoc(inventoryRef, {
    name,
    status: "Available",
    timestamp: new Date().toISOString()
  });
}

// REAL TIME LISTENER
export function listenInventory(callback) {
  onSnapshot(inventoryRef, (snapshot) => {
    const items = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(items);
  });
}