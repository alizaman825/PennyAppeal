import { CalculatorButton } from '@/components/CalculatorButton';
import CampaignCard from '@/components/CampaignCard';
import { DonationGoal } from '@/components/DonationGoal';
import { FAQSection } from '@/components/FAQSection';
import { FeatureCard } from '@/components/FeatureCard';
import { Greeting } from '@/components/Greeting';
import { LinearGradient } from 'expo-linear-gradient';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

const {width, height} = Dimensions.get('window');

export default function HomeScreen() {
    return (
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <LinearGradient
                colors={['#F47C04', '#F97C04', '#EC7C04', '#FFE4CC', '#FFFFFF']}
                locations={[0, 0.15, 0.20, 0.35, 1]}
                style={styles.gradientContainer}
            >
                {/* Background Section */}
                <View style={styles.backgroundSection}>
                    <View style={styles.overlayContent}>
               
                        <Greeting />
                        <DonationGoal />
                        
                        <View style={styles.featureCardsGrid}>
                            <FeatureCard 
                                title="Round up" 
                                description="$25 Round Up"
                                lastDonation="Last month"
                                iconName="card"
                            />
                            <FeatureCard 
                                title="Quick Donate" 
                                description="5 Days Since"
                                lastDonation="Last donation"
                                iconName="flash"
                            />
                            <FeatureCard 
                                title="Akhirah Portfolio" 
                                description="5 Campaigns" 
                                lastDonation="Supported"
                                iconName="pie-chart"
                            />
                            <FeatureCard 
                                title="Auto Donate" 
                                description="$250 Monthly"
                                lastDonation="Palestine Relief"
                                iconName="refresh"
                            />
                        </View>
                        
                        <View style={styles.calculatorsSection}>
                            <Text style={styles.calculatorsSectionTitle}>Calculators</Text>
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.calculatorsRow}
                                style={styles.calculatorsScrollView}
                            >
                                <CalculatorButton title="Zakat" iconName="cube"/>
                                <CalculatorButton title="Fidya" iconName="heart"/>
                                <CalculatorButton title="Aqiqah" iconName="paw"/>
                                <CalculatorButton title="Kafarrah" iconName="gift"/>
                            </ScrollView>
                        </View>




                        {/* Emergency Response Section */}
                        <View style={styles.emergencySection}>
                            <Text style={styles.sectionTitle}>Emergency Response</Text>
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.campaignsRow}
                            >
                                <CampaignCard 
                                    title="Donate for Pakistan Flood"
                                    image={require('@/assets/images/pakistan-flood.png')}
                                    donors="250 Donors"
                                />
                                <CampaignCard 
                                    title="Yemen Crisis Relief"
                                    image={require('@/assets/images/background.png')}
                                    donors="180 Donors"
                                />
                            </ScrollView>
                        </View>

                        {/* Events Section */}
                       

                        {/* Featured Section */}
                        <View style={styles.featuredSection}>
                            <Text style={styles.sectionTitle}>Featured</Text>
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.campaignsRow}
                            >
                                <CampaignCard 
                                    title="Education Fund"
                                    image={require('@/assets/images/background.png')}
                                    donors="420 Donors"
                                    width={width * 0.4}
                                />
                                <CampaignCard 
                                    title="Medical Aid"
                                    image={require('@/assets/images/background.png')}
                                    donors="350 Donors"
                                    width={width * 0.4}
                                />
                                <CampaignCard 
                                    title="Medical Aid"
                                    image={require('@/assets/images/background.png')}
                                    donors="350 Donors"
                                    width={width * 0.4}
                                />
                            </ScrollView>
                        </View>


                        <View style={styles.eventsSection}>
                            <Text style={styles.sectionTitle}>Events</Text>
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.campaignsRow}
                            >
                                <CampaignCard 
                                    title="Help Gaza Children"
                                    image={require('@/assets/images/background.png')}
                                    donors="320 Donors"
                                />
                                 <CampaignCard 
                                    title="Help Gaza Children"
                                    image={require('@/assets/images/background.png')}
                                    donors="320 Donors"
                                />
                                 <CampaignCard 
                                title="Help Gaza Children"
                                image={require('@/assets/images/background.png')}
                                donors="320 Donors"
                            />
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
                </View>
            </LinearGradient>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: '#FFFFFF', // Fallback background
    },
    gradientContainer: {
        minHeight: height, // Ensure it covers full screen height minimum
    },
    backgroundSection: {
        minHeight: height * 0.9, // Minimum coverage
    },
    overlayContent: {
        paddingHorizontal: 16,
        paddingBottom: 20, // Add bottom padding for proper spacing
    },
    logo: {
        width: 217,
        height: 285,
        marginBottom: 20
    },
    featureCardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
        marginTop: 24
    },
    calculatorsSection: {
        marginTop: 24,
        gap: 20
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#5A606D',
        fontFamily: 'ProximaNova-Bold',
   
    },
    calculatorsSectionTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#000000',
        fontFamily: 'ProximaNova-Bold',
    },
    calculatorsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15,
    },
    calculatorsScrollView: {
        backgroundColor: 'transparent',
    },
    emergencySection: {
        marginTop: 24,
    },
    eventsSection: {
        marginTop: 24,
    },
    faqSection: {
        marginTop: 1,
    },
    featuredSection: {
        marginTop: 10,
    },
    campaignsRow: {
        flexDirection: 'row',
        gap: 15,
    },
    volunteerSection: {
        alignItems: 'center',
        marginTop: 2,
        paddingVertical: 0,
        marginBottom: 100
    },
    volunteerText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#EF7D00',
        fontFamily: 'ProximaNova-Bold',
       
    }
    
});
