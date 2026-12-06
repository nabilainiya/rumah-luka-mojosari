import { db } from "./firebase-config.js";
import {
    collection, doc, onSnapshot, addDoc, updateDoc, deleteDoc,
    getDocsFromServer, writeBatch
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

/* Read Layanan */
const services = collection(db, "services");

export function watchServices(callback, onError) {
    return onSnapshot(services, { includeMetadataChanges: true }, snapshot => {
        const data = snapshot.docs.map(item => ({ ...item.data(), id: item.id }));
        data.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        callback(data, snapshot.metadata);
    }, onError);
}

/* CRUD Layanan */
export const addService = data => addDoc(services, data);
export const updateService = (id, data) => updateDoc(doc(services, id), data);
export const deleteService = id => deleteDoc(doc(services, id));

/* Data Awal */
export async function seedServices(data) {
    const snapshot = await getDocsFromServer(services);
    if (!snapshot.empty) throw new Error("Database sudah berisi layanan.");
    const batch = writeBatch(db);
    data.forEach((item, index) => batch.set(doc(services, `initial-${index + 1}`), item));
    await batch.commit();
}