import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Greeting = ({ userName }: { userName: string }) => (
  <View style={styles.greetingContainer}>
    <View style={styles.logoContainer}>
      <Image 
        source={require('../assets/images/logo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
    <View style={styles.headerRight}>
      <Text style={styles.greetingText}>
        <Text style={styles.greetingBold}>Salam,</Text> {userName}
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
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 0,
    },
    logoContainer: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        padding: 0,
    },
    logo: {
        width: width * 0.5,
        height: height * 0.11,
        marginLeft: -(width * 0.12),
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 15,
    },
    greetingText: {
        fontSize: width * 0.04,
        color: '#FFFFFF',
    },
    greetingBold: {
        fontWeight: 'bold',
    },
    searchIcon: {
        width: width * 0.06,
        height: width * 0.06,
    },
}); 