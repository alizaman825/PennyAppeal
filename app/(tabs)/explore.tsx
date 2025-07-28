import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors } from '@/constants/Colors';


export default function TabTwoScreen() {

  const campaigns = [
    {
      id: 1,
      title: 'Palestine Relief',
      description: 'Emergency aid for families affected by the crisis in Palestine',
      raised: '$125,000',
      goal: '$200,000',
      progress: 62.5,
      image: require('@/assets/images/background.png'),
    },
    {
      id: 2,
      title: 'Clean Water Project',
      description: 'Providing clean drinking water to communities in need',
      raised: '$89,500',
      goal: '$150,000',
      progress: 59.7,
      image: require('@/assets/images/background.png'),
    },
    {
      id: 3,
      title: 'Education for All',
      description: 'Supporting children\'s education in underprivileged areas',
      raised: '$67,200',
      goal: '$100,000',
      progress: 67.2,
      image: require('@/assets/images/background.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: Colors.primary }]}>
          <Text style={styles.headerTitle}>Explore Campaigns</Text>
          <Text style={styles.headerSubtitle}>Make a difference today</Text>
        </View>

        {/* Campaigns List */}
        <View style={styles.campaignsContainer}>
          {campaigns.map((campaign) => (
            <TouchableOpacity key={campaign.id} style={[styles.campaignCard, { backgroundColor: Colors.cardBackground }]}>
              <Image source={campaign.image} style={styles.campaignImage} contentFit="cover" />
              <View style={styles.campaignContent}>
                <Text style={[styles.campaignTitle, { color: Colors.textDark }]}>{campaign.title}</Text>
                <Text style={[styles.campaignDescription, { color: Colors.textLight }]}>{campaign.description}</Text>
                
                {/* Progress Section */}
                <View style={styles.progressSection}>
                  <View style={styles.progressRow}>
                    <Text style={[styles.progressText, { color: Colors.textDark }]}>
                      Raised: {campaign.raised}
                    </Text>
                    <Text style={[styles.progressText, { color: Colors.textDark }]}>
                      Goal: {campaign.goal}
                    </Text>
                  </View>
                  <View style={styles.progressBarContainer}>
                    <View 
                      style={[
                        styles.progressBar, 
                        { 
                          width: `${campaign.progress}%`, 
                          backgroundColor: Colors.progressGreen 
                        }
                      ]} 
                    />
                  </View>
                  <Text style={[styles.progressPercentage, { color: Colors.primary }]}>
                    {campaign.progress}% Complete
                  </Text>
                </View>

                <TouchableOpacity style={[styles.donateButton, { backgroundColor: Colors.primary }]}>
                  <Text style={styles.donateButtonText}>Donate Now</Text>
                  <Ionicons name="heart" size={16} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={[styles.sectionTitle, { color: Colors.textDark }]}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: Colors.cardBackground }]}>
              <Ionicons name="calculator" size={24} color={Colors.primary} />
              <Text style={[styles.quickActionText, { color: Colors.textDark }]}>Zakat Calculator</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: Colors.cardBackground }]}>
              <Ionicons name="calendar" size={24} color={Colors.primary} />
              <Text style={[styles.quickActionText, { color: Colors.textDark }]}>Prayer Times</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: Colors.cardBackground }]}>
              <Ionicons name="location" size={24} color={Colors.primary} />
              <Text style={[styles.quickActionText, { color: Colors.textDark }]}>Find Mosques</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: Colors.cardBackground }]}>
              <Ionicons name="book" size={24} color={Colors.primary} />
              <Text style={[styles.quickActionText, { color: Colors.textDark }]}>Islamic Resources</Text>
            </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  campaignsContainer: {
    padding: 20,
    gap: 20,
  },
  campaignCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  campaignImage: {
    width: '100%',
    height: 150,
  },
  campaignContent: {
    padding: 20,
  },
  campaignTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  campaignDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },
  progressSection: {
    marginBottom: 20,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  donateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  donateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  quickActionsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  quickActionButton: {
    width: '47%',
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
});
