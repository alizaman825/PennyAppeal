import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

// Simple greeting component
const Greeting = () => (
  <View style={styles.greetingContainer}>
    <Text style={styles.greetingText}>Salam, Ahmed</Text>
  </View>
);

// Simple goal component
const DonationGoal = () => (
  <View style={styles.goalContainer}>
    <View style={styles.goalRow}>
      <Text style={styles.goalAmount}>$450</Text>
      <View style={styles.goalCenter}>
        <Text style={styles.goalText}>2024 donation goal</Text>
        <Ionicons name="information-circle" size={16} color="#FFFFFF" />
      </View>
      <Text style={styles.goalAmount}>$1,000</Text>
    </View>
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>
    </View>
  </View>
);

// Simple card component
const FeatureCard = ({ title, description, iconName }: { title: string; description: string; iconName: any }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Ionicons name={iconName} size={24} color="#FF6B35" />
    </View>
    <Text style={styles.cardDescription}>{description}</Text>
  </View>
);

// Simple calculator button component
const CalculatorButton = ({ title, iconName }: { title: string; iconName: any }) => (
  <View style={styles.calculatorButton}>
    <View style={styles.calculatorIcon}>
      <Ionicons name={iconName} size={32} color="#4A7C59" />
    </View>
    <Text style={styles.calculatorText}>{title}</Text>
  </View>
);

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Background Image - moved down */}
      <Image
        source={require('@/assets/images/background.png')}
        style={styles.backgroundImage}
        contentFit="cover"
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Top Section */}
        <View style={styles.topSection}>
          <Greeting />
          <DonationGoal />

          {/* Cards Grid */}
          <View style={styles.cardsGrid}>
            <FeatureCard 
              title="Round up" 
              description="$25 Round Up Last Month" 
              iconName="card" 
            />
            <FeatureCard 
              title="Quick Donate" 
              description="5 Days Since Last Donation" 
              iconName="flash" 
            />
            <FeatureCard 
              title="Akhirah Portfolio" 
              description="5 Campaigns Supported" 
              iconName="pie-chart" 
            />
            <FeatureCard 
              title="Auto Donate" 
              description="Next Donation: Palestine Relief" 
              iconName="refresh" 
            />
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <Text style={styles.calculatorsTitle}>Calculators</Text>
          <View style={styles.calculatorsRow}>
            <CalculatorButton title="Zakat" iconName="cube" />
            <CalculatorButton title="Fidya" iconName="heart" />
            <CalculatorButton title="Kafarrah" iconName="gift" />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    position: 'absolute',
    width: width,
    height: height * 0.65,
    top: 80, // Moved down to hide system UI
    left: 0,
  },
  scrollView: {
    flex: 1,
  },
  topSection: {
    minHeight: height * 0.65,
    paddingTop: 100, // Increased to account for moved background
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  greetingContainer: {
    alignItems: 'flex-end',
    marginTop: 20,
    marginBottom: 30,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  goalContainer: {
    marginBottom: 40,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  goalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  goalCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  goalText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 5,
  },
  progressContainer: {
    marginTop: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '45%',
    backgroundColor: '#4A7C59',
    borderRadius: 4,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  card: {
    width: (width - 55) / 2,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7F8C8D',
  },
  bottomSection: {
    backgroundColor: '#4A7C59',
    paddingHorizontal: 20,
    paddingVertical: 30,
    minHeight: 200,
  },
  calculatorsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
  },
  calculatorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  calculatorButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  calculatorIcon: {
    marginBottom: 10,
  },
  calculatorText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
});
