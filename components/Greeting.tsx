import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Greeting = () => (
  <View style={styles.greetingContainer}>
    <View style={styles.headerRight}>
      <Text style={styles.greetingText}>
        <Text style={styles.greetingBold}>Salam,</Text> Ahmed
      </Text>
      <Image 
        source={require('../assets/images/ic_outline-search.png')} 
        style={styles.searchIcon}
        resizeMode="contain"
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
    greetingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 50, // Move up to notch area
    },
    logo: {
        width: width * 0.12, // Responsive to screen width
        height: width * 0.12,
        maxWidth: 60,
        maxHeight: 60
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
    },
    searchIcon: {
        width: 24,
        height: 24,
        tintColor: '#FFFFFF'
    }
}); 