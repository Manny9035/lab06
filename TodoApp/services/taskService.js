import { db } from '../firebase/config';
import { collection, addDoc, getDocs, doc, deleteDoc } from 'firebase/firestore';

const tasksCollectionRef = collection(db, 'tasks');

const addTask = async (task) => {
  try {
    await addDoc(tasksCollectionRef, task);
  } catch (error) {
    console.error("Error adding document: ", error);
  }
};

const getTasks = async () => {
  try {
    const data = await getDocs(tasksCollectionRef);
    return data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  } catch (error) {
    console.error("Error getting documents: ", error);
    return [];
  }
};

const deleteTask = async (id) => {
  try {
    const taskDoc = doc(db, 'tasks', id);
    await deleteDoc(taskDoc);
  } catch (error) {
    console.error("Error deleting document: ", error);
  }
};

export { addTask, getTasks, deleteTask };
