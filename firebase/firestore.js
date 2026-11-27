import { db } from "./firebase-config.js";
import {
  collection, doc, getDoc, getDocs, query, orderBy
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export { db };

// Daftar layanan yang aktif, diurutkan berdasarkan field "order"
export async function getServices() {
  const snap = await getDocs(query(collection(db, "services"), orderBy("order")));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((s) => s.isActive !== false);
}

// Info usaha: settings/business
export async function getSettings() {
  const snap = await getDoc(doc(db, "settings", "business"));
  return snap.exists() ? snap.data() : null;
}

// Konten halaman: contents/home, contents/profile, dst.
export async function getContent(id) {
  const snap = await getDoc(doc(db, "contents", id));
  return snap.exists() ? snap.data() : null;
}