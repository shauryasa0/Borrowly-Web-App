import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDAzYU7vWOniJYmGNfCrq4e2g3uQpTNlNw",
  authDomain: "info-340-borrowly.firebaseapp.com",
  databaseURL: "https://info-340-borrowly-default-rtdb.firebaseio.com",
  projectId: "info-340-borrowly",
  storageBucket: "info-340-borrowly.firebasestorage.app",
  messagingSenderId: "373601241734",
  appId: "1:373601241734:web:c2b7490d5293ed71215f07"
};

initializeApp(firebaseConfig);

createRoot(document.getElementById('root')).render(
  <App />
);
