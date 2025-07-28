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
            <LinearGradient
                    colors={['#E6894A', '#F2A266', '#FFB870', '#FFFFFF']}
                    locations={[0, 0.25, 0.5, 0.75]}
                    style={styles.container}
                >
                {/* <Image 
                        source={require('@/assets/images/logo.png')} 
                        style={styles.logo}
                        resizeMode="contain"
                        /> */}
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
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
                                description="Next donation:" 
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
                    </View>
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
                        image={{uri: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop"}}
                        donors="180 Donors"
                    />
                    <CampaignCard 
                        title="Syria Emergency Aid"
                        image={{uri: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop"}}
                        donors="320 Donors"
                    />
                </ScrollView>
            </View>

            {/* Featured Causes Section */}
            <View style={styles.featuredSection}>
                <Text style={styles.sectionTitle}>Featured Causes</Text>
                <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.campaignsRow}
                >
                    <CampaignCard 
                        title="Winter Relief For Yemen, Libya, Palestine"
                        image={{uri: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop"}}
                        donors="450 Donors"
                        width={width * 0.45}
                        showDonors={false}
                    />
                    <CampaignCard 
                        title="Flood Response in Pakistan"
                        image={require('@/assets/images/pakistan-flood.png')}
                        donors="380 Donors"
                        width={width * 0.45}
                        showDonors={false}
                    />
                    <CampaignCard 
                        title="Education for Syrian Refugees"
                        image={{uri: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop"}}
                        donors="290 Donors"
                        width={width * 0.45}
                        showDonors={false}
                    />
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
                    <CampaignCard 
                        title="Sh. Assim Al Hakeem Tour - Feb 17th - Edmonton"
                        image={{uri: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop"}}
                        donors="150 Attendees"
                        showDonors={false}
                    />
                    <CampaignCard 
                        title="Islamic Conference 2024"
                        image={{uri: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop"}}
                        donors="200 Registered"
                        showDonors={false}
                    />
                </ScrollView>
            </View>

            {/* FAQ Section */}
            <FAQSection />

            {/* Volunteer Section */}
            <View style={styles.volunteerSection}>
                <Text style={styles.volunteerText}>Volunteer with us</Text>
            </View>
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scrollView: {
        flex: 1,
        marginBottom: 10,
    },
    backgroundSection: {
        height: height * 0.7,
        overflow: 'hidden'
    },
    overlayContent: {
        flex: 1,
        paddingHorizontal: 16,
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
        marginTop: 32,
        gap:20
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
        paddingHorizontal: 20,
        marginTop:20,
    },
    eventsSection: {
        paddingHorizontal: 20,
      
    },
    featuredSection: {
        paddingHorizontal: 20,
        paddingVertical: 30,
    
           
    },
    campaignsRow: {
        flexDirection: 'row',
        gap: 15,
    },
    volunteerSection: {
        alignItems: 'center',
        paddingVertical: 0,
        paddingBottom:110
    },
    volunteerText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#EF7D00',
        fontFamily: 'ProximaNova-Bold',
       
    }
    
});
