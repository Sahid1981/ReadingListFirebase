import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useReadingList } from './hooks/useReadingList';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const { books, loading, error } = useReadingList();
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={books}
          keyExtractor={(book) => book.id}
          renderItem={({ item }) => <Text>{item.title}</Text>}
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
