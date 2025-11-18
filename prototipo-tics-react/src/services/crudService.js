import { db } from "./firebaseConfig";
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore";

const COL = "personas"; // Cambia el nombre de la colección si lo deseas

export async function createDoc(data){
  const ref = collection(db, COL);
  const res = await addDoc(ref, data);
  return res.id;
}

export async function getAllDocs(){
  const ref = collection(db, COL);
  const snap = await getDocs(ref);
  return snap.docs.map(d=> ({id:d.id, ...d.data()}));
}

export async function updateDocById(id, data){
  const ref = doc(db, COL, id);
  await updateDoc(ref, data);
  return true;
}

export async function deleteDocById(id){
  const ref = doc(db, COL, id);
  await deleteDoc(ref);
  return true;
}
