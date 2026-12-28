import { useState } from "react";
import { Alert, View, TextInput, Button } from "react-native"

type Props = {
    onAdd: (title: string) => Promise<void>;
};
export default function AddBookForm({ onAdd } : Props) {
    const [title, setTitle] = useState("");
    const [sending, setSending] = useState(false);

    const bookAdd = async () => {
        const cleanTitle = title.trim()
        if (cleanTitle == "") {
            setTitle("");
            return;
        }

        setSending(true);
        try {
            await onAdd(cleanTitle);
            setTitle("");
        } catch (error) {
            Alert.alert("Error", "Could not add book");
        }
        finally {
            setSending(false);
        }
    }

    return(
    <View>
        <TextInput value={title} onChangeText={setTitle} placeholder="Book" />
        <Button title="Add" onPress={bookAdd} disabled={sending} />
    </View>
    );
}