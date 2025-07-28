import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export const DonationGoal = () => (
  <View style={styles.goalContainer}>
    <View style={styles.goalRow}>
      <Text style={styles.goalAmount}>$450</Text>
      <View style={styles.goalCenter}>
        <Text style={styles.goalText}>2024 donation goal</Text>
        <Ionicons name="information-circle" size={16} color="#FFFFFF"/>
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
        marginTop: 54
    },
    goalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    goalAmount: {
        fontSize: 14,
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
        fontSize: 14,
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Regular'
    },
    progressContainer: {
        marginTop: 10
    },
    progressBarBackground: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 4,
        overflow: 'hidden'
    },
    progressBar: {
        height: 8,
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