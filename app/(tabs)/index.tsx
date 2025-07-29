import { CalculatorButton } from '@/components/CalculatorButton';
import CampaignCard from '@/components/CampaignCard';
import { DonationGoal } from '@/components/DonationGoal';
import { FAQSection } from '@/components/FAQSection';
import { FeatureCard } from '@/components/FeatureCard';
import { Greeting } from '@/components/Greeting';
import {
  CALCULATORS,
  DONATION_GOAL,
  EMERGENCY_CAMPAIGNS,
  EVENTS,
  FEATURED_CAMPAIGNS,
  FEATURE_CARDS
} from '@/constants/homeData';
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const {width, height} = Dimensions.get('window');

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Background Image Section */}
                <ImageBackground
                    source={require('@/assets/images/background.png')}
                    style={styles.backgroundImage}
                    resizeMode="stretch"
                >
                    <View style={styles.backgroundContent}>
                        {/* Header Section with Greeting */}
                        <Greeting userName="Ahmed" />
                        
                        {/* Donation Goal Section */}
                        <DonationGoal data={DONATION_GOAL} />
                        
                        {/* Feature Cards Grid */}
                        <View style={styles.featureCardsGrid}>
                            {FEATURE_CARDS.map((card, index) => (
                                <FeatureCard 
                                    key={index}
                                    title={card.title}
                                    description={card.description}
                                    lastDonation={card.lastDonation}
                                    iconName={card.iconName}
                                />
                            ))}
                        </View>
                        
                        {/* Calculators Section */}
                        <View style={styles.calculatorsSection}>
                            <Text style={styles.calculatorsSectionTitle}>Calculators</Text>
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.calculatorsRow}
                                style={styles.calculatorsScrollView}
                            >
                                {CALCULATORS.map((calculator, index) => (
                                    <CalculatorButton 
                                        key={index}
                                        title={calculator.title} 
                                        iconName={calculator.iconName}
                                    />
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </ImageBackground>

                {/* White Background Sections */}
                <View style={styles.whiteSections}>
                    {/* Emergency Response Section */}
                    <View style={styles.emergencySection}>
                        <Text style={{...styles.sectionTitle, marginBottom: 13}}>Emergency Response</Text>
                        <ScrollView 
                            horizontal 
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.campaignsRow}
                        >
                            {EMERGENCY_CAMPAIGNS.map((campaign, index) => (
                                <CampaignCard 
                                    key={index}
                                    title={campaign.title}
                                    image={campaign.image}
                                    donors={campaign.donors}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    {/* Featured Section */}
                    <View style={styles.featuredSection}>
                        <Text style={styles.sectionTitle}>Featured</Text>
                        <ScrollView 
                            horizontal 
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.campaignsRow}
                        >
                            {FEATURED_CAMPAIGNS.map((campaign, index) => (
                                <CampaignCard 
                                    key={index}
                                    title={campaign.title}
                                    image={campaign.image}
                                    donors={campaign.donors}
                                    width={campaign.width ? width * campaign.width : undefined}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    {/* Events Section */}
                    <View style={styles.eventsSection}>
                        <Text style={styles.sectionTitle}>Events</Text>
                        <ScrollView 
                            horizontal 
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.campaignsRow}
                        >
                            {EVENTS.map((event, index) => (
                                <CampaignCard 
                                    key={index}
                                    title={event.title}
                                    image={event.image}
                                    donors={event.donors}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    {/* FAQ Section */}
                    <View style={styles.faqSection}>
                        <FAQSection />
                    </View>

                    {/* Volunteer Section */}
                    <View style={styles.volunteerSection}>
                        <Text style={styles.volunteerText}>Become a Volunteer</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollView: {
        flex: 1,
    },
    backgroundImage: {
        width: '100%',
        minHeight: height * 0.67,
    },
    backgroundContent: {
        paddingBottom: 20,
        paddingHorizontal: 16,
    },
    whiteSections: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
    },
    featureCardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
        marginTop: 32,
    },
    calculatorsSection: {
        marginTop: 32,
        gap: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#5A606D',
        fontFamily: 'ProximaNova-Bold',
        marginBottom: 16,
    },
    calculatorsSectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
        fontFamily: 'ProximaNova-Bold',
    },
    calculatorsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15,
        paddingBottom:10
    },
    calculatorsScrollView: {
        backgroundColor: 'transparent',
    },
    emergencySection: {
    },
    eventsSection: {
        marginTop: 24,
    },
    faqSection: {
        marginTop: 24,
    },
    featuredSection: {
        marginTop: 24,
    },
    campaignsRow: {
        flexDirection: 'row',
        gap: 15,
    },
    volunteerSection: {
        alignItems: 'center',
        marginTop: 24,
        paddingVertical: 20,
        marginBottom: 100,
    },
    volunteerText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#EF7D00',
        fontFamily: 'ProximaNova-Bold',
    },
});
