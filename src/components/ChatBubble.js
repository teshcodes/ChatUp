 import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ChatBubble({ text }) {
  return (
    <View style={styles.bubble}>
      <Text>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    backgroundColor: '#e1ffc7',
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
});
