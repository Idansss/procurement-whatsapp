import { View, Text, StyleSheet } from 'react-native';

export default function Vendors() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Vendors Screen - Browse and manage vendors</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

