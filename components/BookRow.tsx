import { View, Text, Alert, Button } from "react-native";
import { Book } from "../types/Books";

type Props = {
    book: Book;
    onRemove: (id: string) => Promise<void>;
};

export default function BookRow({ book, onRemove }: Props) {
    const bookRemove = async () => {
        try {
            await onRemove(book.id);
        } catch (error) {
            Alert.alert("Error", "Could not remove book");
        }
    };
    return (
    <View>
        <Text>{book.title}</Text>
        <Button title="Delete" onPress={bookRemove} />
    </View>
    );
};