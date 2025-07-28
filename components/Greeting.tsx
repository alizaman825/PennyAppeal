import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Greeting = () => (
  <View style={styles.greetingContainer}>
    <Image 
      source={require('../assets/images/logo.png')} 
      style={styles.logo}
      resizeMode="contain"
    />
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
        paddingTop: 5, // Move up to notch area
    },
    logo: {
        width: width * 0.45, // Smaller than 0.6 (was 4x, now ~3x)
        height: width * 0.45,
        maxWidth: 210, // Smaller than 280
        maxHeight: 210
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    greetingText: {
        fontSize: width * 0.06, // Responsive font size
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Regular'
    },
    greetingBold: {
        fontWeight: 'bold',
        fontFamily: 'ProximaNova-Bold'
    },
    searchIcon: {
        width: width * 0.06, // Responsive icon size
        height: width * 0.06,
        tintColor: '#FFFFFF'
    }
}); 