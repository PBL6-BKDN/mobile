// screens/SOSScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SOSScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Màn Hình SOS</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});

export default SOSScreen;