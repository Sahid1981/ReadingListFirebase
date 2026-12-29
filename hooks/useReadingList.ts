import { useEffect, useState } from "react"
import { Book } from "../types/Books"
import { BOOKS, firestore, collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc, updateDoc } from "../firebase/Config";

export function useReadingList() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        const q = query(collection(firestore, BOOKS), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const bookList: Book[] = snapshot.docs.map((book) => ({
                id: book.id,
                title: book.data().title,
                read: book.data().read
            }))
            setBooks(bookList);
            setLoading(false);
            setError(null)
            
        }, (error) => {
            setError(error.message);
            setLoading(false);
        });
        
        return unsubscribe;
    }, [])

    const addBook = async (title:string ) => {
        await addDoc(collection(firestore, BOOKS), {
            title: title,
            read: false,
            createdAt: serverTimestamp(),
        });
        
    }

    const removeBook = async (id:string) => {
        await deleteDoc(doc(firestore, BOOKS, id));
    }

    const toggleRead = async (id:string, read:boolean) => {
        await updateDoc(doc(firestore, BOOKS, id), {read: !read});
        
    }

    return { books, loading, error, addBook, removeBook, toggleRead }
}