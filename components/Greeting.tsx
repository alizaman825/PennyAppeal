import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export const Greeting = () => (
  <View style={styles.greetingContainer}>
    <View style={styles.headerRight}>
      <Text style={styles.greetingText}>
        <Text style={styles.greetingBold}>Salam,</Text> Ahmed
      </Text>
      <Ionicons name="search" size={24} color="#FFFFFF" />
    </View>
  </View>
);

const styles = StyleSheet.create({
    greetingContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 30,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    greetingText: {
        fontSize: 24,
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Regular'
    },
    greetingBold: {
        fontWeight: 'bold',
        fontFamily: 'ProximaNova-Bold'
    }
}); 