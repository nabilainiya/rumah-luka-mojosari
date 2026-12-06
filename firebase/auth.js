import { auth, db } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


/* Memverifikasi email dan password admin */
export function loginAdmin(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
}


/* Mengakhiri sesi login admin */
export function logoutAdmin() {
    return signOut(auth);
}


/* Memantau perubahan status login pengguna */
export function watchAuth(callback) {
    return onAuthStateChanged(auth, callback);
}


/* Memeriksa UID dan role pengguna pada collection admins */
export async function isAdmin(user) {

    if (!user) {
        return false;
    }

    const snap = await getDoc(
        doc(db, "admins", user.uid)
    );

    return snap.exists()
        && snap.data().role === "admin";
}