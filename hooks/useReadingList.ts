import { useEffect, useState } from "react"
import { Book } from "../types/Books"
import { BOOKS, firestore, collection, query, orderBy, onSnapshot } from "../firebase/Config";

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

    return { books, loading, error }
}