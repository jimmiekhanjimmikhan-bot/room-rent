// Rent & Room Tools — public Firebase client.
 // This web configuration identifies the Firebase project; it is not an admin credential.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBvVYhSPNW8wS4bOsUoRw6BzWbffgsVyeo",
  authDomain: "nexora-79c9e.firebaseapp.com",
  databaseURL: "https://nexora-79c9e-default-rtdb.firebaseio.com/",
  projectId: "nexora-79c9e",
  storageBucket: "nexora-79c9e.firebasestorage.app",
  messagingSenderId: "683771727471",
  appId: "1:683771727471:web:e6ee1b8d1ad98b2228c79a"
};

const app = initializeApp(firebaseConfig, "rent-room-tools");
const database = getDatabase(app);

export async function getPublicCityRates() {
  const snapshot = await get(ref(database, "rentRoomTools/cityRates"));
  return snapshot.exists() ? snapshot.val() : null;
}
