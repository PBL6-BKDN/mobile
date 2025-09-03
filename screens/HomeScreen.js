import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hỗ Trợ Người Khiếm Thị</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Call', { deviceId: '123' })}
      >
        <Text style={styles.buttonText}>Gọi Video</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: 'red' }]}
        onPress={() => navigation.navigate('SOS')}
      >
        <Text style={styles.buttonText}>Xem Tín Hiệu SOS</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, color: '#333' },
  button: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
});

export default HomeScreen;