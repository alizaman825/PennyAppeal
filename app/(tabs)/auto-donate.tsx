import { StyleSheet, Text, View } from 'react-native';

export default function AutoDonateScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auto Donate</Text>
      <Text style={styles.subtitle}>Coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B3F49',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#5A606D',
  },
}); 