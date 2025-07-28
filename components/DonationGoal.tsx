import { Ionicons } from '@expo/vector-icons';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export const DonationGoal = () => (
  <View style={styles.goalContainer}>
    <View style={styles.goalRow}>
      <Text style={styles.goalAmount}>$450</Text>
      <View style={styles.goalCenter}>
        <Text style={styles.goalText}>2024 donation goal</Text>
        <Ionicons name="information-circle" size={width * 0.04} color="#FFFFFF"/>
      </View>
      <Text style={styles.goalAmount}>$1,000</Text>
    </View>
    <View style={styles.progressContainer}>
      <View style={styles.progressBarBackground}>
        <View style={styles.whiteProgressFill}/>
        <View style={styles.progressBar}>
          <View style={styles.progressFill}/>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
    goalContainer: {
        marginTop: height * 0.01 // Reduced from 0.07 to 0.03
    },
    goalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    goalAmount: {
        fontSize: width * 0.035, // Responsive font size
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Bold'
    },
    goalCenter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    goalText: {
        fontSize: width * 0.035, // Responsive font size
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Regular'
    },
    progressContainer: {
        marginTop: height * 0.012 // Responsive margin
    },
    progressBarBackground: {
        height: height * 0.01, // Responsive height
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 4,
        overflow: 'hidden'
    },
    progressBar: {
        height: height * 0.01, // Responsive height
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 4,
        overflow: 'hidden',
        zIndex: 2
    },
    progressFill: {
        height: '100%',
        width: '40%',
        backgroundColor: '#3B9781',
        borderRadius: 4,
        zIndex: 3
    },
    whiteProgressFill: {
        position: 'absolute',
        height: '100%',
        width: '55%',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        zIndex: 1
    }
}); 