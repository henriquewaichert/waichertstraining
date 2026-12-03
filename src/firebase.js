import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
const config={apiKey:'AIzaSyCtVpPmoOqzvahsIg1v_KyUiszvkdHp1qg',authDomain:'waichert-s-training.firebaseapp.com',projectId:'waichert-s-training',storageBucket:'waichert-s-training.firebasestorage.app',messagingSenderId:'200544519958',appId:'1:200544519958:web:f24a20f698a50ef20ef237'};
const app=initializeApp(config);
export const auth=getAuth(app);
export const db=getFirestore(app);
