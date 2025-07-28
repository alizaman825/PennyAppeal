import { CalculatorButton } from '@/components/CalculatorButton';
import { CampaignCard } from '@/components/CampaignCard';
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
                    colors={['#D65A00', '#EF7D00', '#FF9A3C', '#FFFFFF']}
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
                            <Text style={styles.sectionTitle}>Calculators</Text>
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
                        image={require('@/assets/images/background.png')}
                    />
                    <CampaignCard 
                        title="Donate for Pakistan Flood" 
                        image={require('@/assets/images/background.png')}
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
                        image={require('@/assets/images/background.png')}
                    />
                    <CampaignCard 
                        title="Sh. Assim Al Hakeem Tour - Feb 17th - Edmonton" 
                        image={require('@/assets/images/background.png')}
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
                        title="Winter Relief For Yemen, Libya, Pales.." 
                        image={require('@/assets/images/background.png')}
                    />
                    <CampaignCard 
                        title="Flood response in Pakistan" 
                        image={require('@/assets/images/background.png')}
                    />
                    <CampaignCard 
                        title="Flood response in Pakistan" 
                        image={require('@/assets/images/background.png')}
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
        flex: 1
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
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 16,
        fontFamily: 'ProximaNova-Bold'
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
        paddingVertical: 10
    },
    eventsSection: {
        paddingHorizontal: 20,
        paddingVertical: 30
    },
    featuredSection: {
        paddingHorizontal: 20,
        paddingVertical: 30
    },
    campaignsRow: {
        flexDirection: 'row',
        gap: 15
    },
    volunteerSection: {
        alignItems: 'center',
        paddingVertical: 20
    },
    volunteerText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#EF7D00',
        fontFamily: 'ProximaNova-Bold'
    }
});
