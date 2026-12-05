import { db } from "./firebase-config.js";
import {
  collection, doc, getDoc, getDocs, query, orderBy, where,
  addDoc, updateDoc, deleteDoc, setDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export { db };

/* ========== Dipakai halaman publik ========== */

// Layanan aktif, diurutkan berdasarkan field "order"
export async function getServices() {
  const snap = await getDocs(query(collection(db, "services"), orderBy("order")));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((s) => s.isActive !== false);
}

// Info usaha: location/main
export async function getLocation() {
  const snap = await getDoc(doc(db, "location", "main"));
  return snap.exists() ? snap.data() : null;
}

// Testimoni yang sudah terbit (query harus memakai where isPublished == true)
export async function getTestimonials() {
  const snap = await getDocs(
    query(collection(db, "testimonials"), where("isPublished", "==", true))
  );
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
}

/* ========== Dipakai halaman admin (butuh login sebagai admin) ========== */

// Semua layanan, termasuk yang nonaktif
export async function getAllServices() {
  const snap = await getDocs(query(collection(db, "services"), orderBy("order")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
export const addService = (data) => addDoc(collection(db, "services"), data);
export const updateService = (id, data) => updateDoc(doc(db, "services", id), data);
export const deleteService = (id) => deleteDoc(doc(db, "services", id));

// Semua testimoni, termasuk yang belum terbit
export async function getAllTestimonials() {
  const snap = await getDocs(collection(db, "testimonials"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
export const addTestimonial = (data) =>
  addDoc(collection(db, "testimonials"), { ...data, createdAt: serverTimestamp() });
export const setTestimonialPublished = (id, isPublished) =>
  updateDoc(doc(db, "testimonials", id), { isPublished });
export const deleteTestimonial = (id) => deleteDoc(doc(db, "testimonials", id));

// Simpan info lokasi dan kontak (menggabung dengan data yang sudah ada)
export const saveLocation = (data) =>
  setDoc(doc(db, "location", "main"), data, { merge: true });