
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArNK2FpOQGR3Mu-KwK27TN196a5JXDR_4",
  authDomain: "proyecto-iot-agua.firebaseapp.com",
  databaseURL: "https://proyecto-iot-agua-default-rtdb.firebaseio.com",
  projectId: "proyecto-iot-agua",
  storageBucket: "proyecto-iot-agua.appspot.com",
  messagingSenderId: "208535688741",
  appId: "1:208535688741:web:7d3b71c410c69af4a9d1cc",
  measurementId: "G-NP2HYVNJDP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);
