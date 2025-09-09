 import React from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';

const dummyStatus = [
  { id: '1', user: 'Alice', type: 'video', content: 'Video about baking 🍰' },
  { id: '2', user: 'Bob', type: 'note', content: 'Looking for someone to play chess ♟️' },
  { id: '3', user: 'Carol', type: 'video', content: 'Short reel: coding tips 💻' },
];

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status / Feed</Text>
      <FlatList
        data={dummyStatus}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.statusItem}>
            <Text style={styles.user}>{item.user}:</Text>
            <Text>{item.content}</Text>
            <Button title="Join" onPress={() => alert(`Request sent to ${item.user}`)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  statusItem: { marginBottom: 15, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  user: { fontWeight: 'bold' },
});
