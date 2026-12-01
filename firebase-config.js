const firebaseConfig = {
    apiKey: "AIzaSyCciOJxfI7gtUM3XJ8sKCmqW6HAWshUH-A",
    authDomain: "proyecto-de-titulacion-ca25f.firebaseapp.com",
    projectId: "proyecto-de-titulacion-ca25f",
    messagingSenderId: "639706107750",
    appId: "1:639706107750:web:cb3a0de8b23469dc2202a7",
    measurementId: "G-SW6DGLJ2ZL"
};

const meteredTurnConfig = {
    appName: "proyecto-titulacion-camara",
    apiKey: "da1ae42f3c77a08387388f1871618182314b"
};

firebase.initializeApp(firebaseConfig);
const firebaseAuth = firebase.auth();
const firebaseDb = firebase.firestore();
