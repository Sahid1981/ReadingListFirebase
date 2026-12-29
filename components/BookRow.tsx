import { View, Text, Alert, Button, Pressable, StyleSheet } from "react-native";
import { Book } from "../types/Books";

type Props = {
    book: Book;
    onRemove: (id: string) => Promise<void>;
    onToggle: (id: string, read: boolean) => Promise<void>
};

export default function BookRow({ book, onRemove, onToggle }: Props) {
    const bookRemove = async () => {
        try {
            await onRemove(book.id);
        } catch (error) {
            console.error("Failed to remove book", error);
            Alert.alert("Error", "Could not remove book");
        }
    };
    
    const toggleRead = async () => {
        try {
            await onToggle(book.id, book.read);
        } catch (error) {
            console.error("Failed change read status", error);
            Alert.alert("Error", "Could not change read status");
        }
    };
    
    return (
    <View style={styles.row}>
        <Pressable onPress={toggleRead} style={styles.title}>
        <Text style={book.read && styles.read}>{book.title}</Text>
        </Pressable>
        <Button title="Delete" onPress={bookRemove} />
    </View>
    )
}

const styles = StyleSheet.create({
    read: {
        textDecorationLine: "line-through",
        color: "gray",
    },
    row: {
        flexDirection: "row",
        paddingVertical: 8,
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    title: {
        flex: 1,
    }
});

