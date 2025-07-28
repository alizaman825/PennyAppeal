import { CalculatorButton } from '@/components/CalculatorButton';
import { CampaignCard } from '@/components/CampaignCard';
import { DonationGoal } from '@/components/DonationGoal';
import { FAQSection } from '@/components/FAQSection';
import { FeatureCard } from '@/components/FeatureCard';
import { Greeting } from '@/components/Greeting';
import {
    Dimensions,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

const {width, height} = Dimensions.get('window');

export default function HomeScreen() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Background Section with ImageBackground */}
            <ImageBackground 
                source={require('@/assets/images/background.png')} 
                style={styles.backgroundSection}
                resizeMode="cover"
            >
                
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
                </View>
                <View style={styles.calculatorsSection}>
                    <Text style={styles.sectionTitle}>Calculators</Text>
                    <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.calculatorsRow}
                    >
                        <CalculatorButton title="Zakat" iconName="cube"/>
                        <CalculatorButton title="Fidya" iconName="heart"/>
                        <CalculatorButton title="Aqiqah" iconName="paw"/>
                        <CalculatorButton title="Kafarrah" iconName="gift"/>
                    </ScrollView>
                </View>
            </ImageBackground>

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
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    backgroundSection: {
        height: height * 0.7,
        overflow: 'hidden'
    },
    decorativeCircle1: {
        position: 'absolute',
        top: -height * 0.4,
        left: '50%',
        width: width * 2.7,
        height: width * 2.7,
        borderRadius: width * 1.35,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        transform: [{ translateX: -width * 1.35 }],
        zIndex: 1
    },
    decorativeCircle2: {
        position: 'absolute',
        top: -height * 0.1,
        left: -width * 0.15,
        width: width * 0.5,
        height: width * 0.5,
        borderRadius: width * 0.25,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        zIndex: 1
    },
    decorativeVector: {
        position: 'absolute',
        top: -height * 0.08,
        left: -width * 0.12,
        width: width * 0.5,
        height: height * 0.14,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 20,
        zIndex: 1
    },
    overlayContent: {
        position: 'relative',
        zIndex: 2,
        flex: 1,
        paddingTop: 30,
        paddingHorizontal: 20,
        paddingBottom: 40
    },

    featureCardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
        marginTop: 23
    },
    calculatorsSection: {
        paddingLeft: 16,
        paddingVertical: 30,
        minHeight: 150,
        marginTop: 16
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5A606D',
        marginBottom: 16,
        fontFamily: 'ProximaNova-Bold'
    },
    calculatorsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15
    },
    emergencySection: {
        paddingHorizontal: 20,
        paddingVertical: 30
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
