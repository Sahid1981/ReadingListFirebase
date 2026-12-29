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
            Alert.alert("Error", "Could not remove book");
        }
    };
    
    const toggleRead = async () => {
        try {
            await onToggle(book.id, book.read);
        } catch (error) {
            Alert.alert("Error", "Could not change read status");
        }
    };
    
    return (
    <View>
        <Pressable onPress={toggleRead}>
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
});

