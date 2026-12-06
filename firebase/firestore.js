import { db } from "./firebase-config.js";

import {
    collection,
    doc,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    getDocsFromServer,
    writeBatch
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export { db };


/* Membuat referensi ke collection services pada Firestore */
const services = collection(db, "services");


/* Membaca dan memantau perubahan data layanan secara realtime */
export function watchServices(callback, onError) {

    return onSnapshot(

        services,

        { includeMetadataChanges: true },

        snapshot => {

            /* Mengubah dokumen Firestore menjadi array JavaScript */
            const data = snapshot.docs.map(item => ({
                ...item.data(),
                id: item.id
            }));

            /* Mengurutkan layanan berdasarkan field order */
            data.sort(
                (a, b) => (a.order ?? 0) - (b.order ?? 0)
            );

            /* Mengirim data terbaru ke halaman yang membutuhkan */
            callback(data, snapshot.metadata);

        },

        onError

    );
}


/* Menambahkan dokumen layanan baru ke Firestore */
export const addService = data =>
    addDoc(services, data);


/* Memperbarui layanan berdasarkan document ID */
export const updateService = (id, data) =>
    updateDoc(doc(services, id), data);


/* Menghapus layanan berdasarkan document ID */
export const deleteService = id =>
    deleteDoc(doc(services, id));


/* Memasukkan data layanan awal apabila database masih kosong */
export async function seedServices(data) {

    /* Memeriksa data langsung dari server Firebase */
    const snapshot = await getDocsFromServer(services);

    /* Mencegah pengisian ulang jika database sudah berisi data */
    if (!snapshot.empty) {
        throw new Error("Database sudah berisi layanan.");
    }

    /* Membuat batch untuk menyimpan beberapa dokumen sekaligus */
    const batch = writeBatch(db);

    /* Membuat document ID untuk setiap layanan awal */
    data.forEach((item, index) => {

        batch.set(
            doc(services, `initial-${index + 1}`),
            item
        );

    });

    /* Menyimpan seluruh dokumen dalam satu operasi batch */
    await batch.commit();
}