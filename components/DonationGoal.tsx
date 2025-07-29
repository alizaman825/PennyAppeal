import { DonationGoalData } from '@/constants/homeData';
import { Ionicons } from '@expo/vector-icons';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

interface DonationGoalProps {
  data: DonationGoalData;
}

export const DonationGoal = ({ data }: DonationGoalProps) => (
  <View style={styles.goalContainer}>
    <View style={styles.goalRow}>
      <Text style={styles.goalAmount}>${data.currentAmount.toLocaleString()}</Text>
      <View style={styles.goalCenter}>
        <Text style={styles.goalText}>{data.goalText}</Text>
        <Ionicons name="information-circle" size={width * 0.04} color="#FFFFFF"/>
      </View>
      <Text style={styles.goalAmount}>${data.goalAmount.toLocaleString()}</Text>
    </View>
    <View style={styles.progressContainer}>
      <View style={styles.progressBarBackground}>
        <View style={[styles.whiteProgressFill, { width: `${data.secondaryProgressPercentage}%` }]}/>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${data.progressPercentage}%` }]}/>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
    goalContainer: {
        marginTop: height * 0.025,
    },
    goalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    goalAmount: {
        fontSize: width * 0.035,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    goalCenter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    goalText: {
        fontSize: width * 0.035,
        color: '#FFFFFF',
    },
    progressContainer: {
        marginTop: height * 0.012,
    },
    progressBarBackground: {
        height: height * 0.01,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 4,
        overflow: 'hidden'
    },
    progressBar: {
        height: height * 0.01,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 4,
        overflow: 'hidden',
        zIndex: 2
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#3B9781',
        borderRadius: 4,
        zIndex: 3
    },
    whiteProgressFill: {
        position: 'absolute',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        zIndex: 1
    }
}); 