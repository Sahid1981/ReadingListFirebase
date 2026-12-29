import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, StyleSheet, Text } from 'react-native';
import { useReadingList } from './hooks/useReadingList';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BookRow from './components/BookRow';
import AddBookForm from './components/AddBookForm';

export default function App() {
  const { books, loading, error, addBook, removeBook, toggleRead } = useReadingList();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Reading List</Text>
        <AddBookForm onAdd={addBook} />
        {loading ? (
          <ActivityIndicator />
        ) : error ? (
          <Text>error: {error}</Text>
        ) : (
          <FlatList
            data={books}
            keyExtractor={(book) => book.id}
            renderItem={({ item }) => <BookRow book={item} onRemove={removeBook} onToggle={toggleRead} />}
            ListEmptyComponent={<Text>No books yet.</Text>}
          />
        )}
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
});
