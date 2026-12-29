import { useState } from "react";
import { Alert, View, TextInput, Button , StyleSheet} from "react-native"

type Props = {
    onAdd: (title: string) => Promise<void>;
};
export default function AddBookForm({ onAdd } : Props) {
    const [title, setTitle] = useState("");
    const [sending, setSending] = useState(false);

    const bookAdd = async () => {
        const cleanTitle = title.trim()
        if (cleanTitle === "") {
            setTitle("");
            return;
        }

        setSending(true);
        try {
            await onAdd(cleanTitle);
            setTitle("");
        } catch (error) {
            console.error("Failed to add book", error);
            Alert.alert("Error", "Could not add book");
        }
        finally {
            setSending(false);
        }
    }

    return(
    <View style={styles.form}>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Book" />
        <Button title="Add" onPress={bookAdd} disabled={sending} />
    </View>
    );
}

const styles = StyleSheet.create({
    form: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
        gap: 8,
    },
    input: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
    },
});