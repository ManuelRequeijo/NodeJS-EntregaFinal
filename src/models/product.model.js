import { collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { getDb } from '../config/firebase.js';

export const productModel = {
  async findAll() {
    const db = getDb();
    const snapshot = await getDocs(collection(db, 'products'));
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  },

  async findById(id) {
    const db = getDb();
    const snapshot = await getDoc(doc(db, 'products', id));
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
  },

  async create(product) {
    const db = getDb();
    const result = await addDoc(collection(db, 'products'), {
      ...product,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: result.id, ...product };
  },

  async update(id, product) {
    const db = getDb();
    const reference = doc(db, 'products', id);
    const snapshot = await getDoc(reference);
    if (!snapshot.exists()) return null;
    await updateDoc(reference, { ...product, updatedAt: serverTimestamp() });
    return { id, ...snapshot.data(), ...product };
  },

  async delete(id) {
    const db = getDb();
    const reference = doc(db, 'products', id);
    const snapshot = await getDoc(reference);
    if (!snapshot.exists()) return null;
    await deleteDoc(reference);
    return { id, ...snapshot.data() };
  },
};
