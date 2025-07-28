import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

interface FeatureCardProps {
    title: string;
    description: string;
    iconName: string;
    color?: string;
    lastDonation?: string;
}

export const FeatureCard = ({title, description, iconName, color = "#FF6B35", lastDonation} : FeatureCardProps) => {
    const getIconSource = (iconName: string) => {
        switch (iconName) {
            case 'card':
                return require('@/assets/images/cardIcon.png');
            case 'pie-chart':
                return require('@/assets/images/pieIcon.png');
            case 'refresh':
                return require('@/assets/images/refresh.png');
            case 'flash':
                return require('@/assets/images/boltIcon.png');
            default:
                return require('@/assets/images/cardIcon.png');
        }
    };

    return (
        <View style={styles.featureCard}>
            <LinearGradient
                colors={['#FFFFFF', 'rgba(255, 255, 255, 0.50)']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={styles.gradientBackground}
            >
                <View style={styles.featureCardContent}>
                    <View style={styles.featureCardText}>
                        <Text style={styles.featureCardTitle}>{title}</Text>
                        <Text style={styles.featureCardDescription}>{description}</Text>
                        <Text style={styles.featureCardDescriptionLastDonation}>{lastDonation}</Text>
                    </View>
                    <Image 
                        source={getIconSource(iconName)} 
                        style={styles.icon}
                        resizeMode="contain"
                    />
                </View>
            </LinearGradient>
        </View>
    );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    featureCard: {
        width: width * 0.44,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6.38
        },
        shadowOpacity: 0.11,
        shadowRadius: 15.22,
        elevation: 5,
        minHeight: height * 0.1, // Minimum height for consistency
        // Remove fixed height to allow dynamic sizing
    },
    gradientBackground: {
        borderRadius: 16,
        padding: width * 0.035, // Responsive padding
        flex: 1,
        justifyContent: 'space-between', // Distribute content evenly
        minHeight: height * 0.08, // Ensure minimum content area
    },
    featureCardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flex: 1, // Allow content to expand
    },
    featureCardText: {
        flex: 1,
        justifyContent: 'space-between', // Distribute text evenly
    },
    featureCardTitle: {
        fontSize: width * 0.04, // Responsive font size
        fontWeight: 'bold',
        color: 'rgba(0, 0, 0, 0.8)',
        marginBottom: 8,
        fontFamily: 'ProximaNova-Bold',
        flexWrap: 'wrap', // Allow text wrapping
    },
    featureCardDescription: {
        fontSize: width * 0.035, // Responsive font size
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: width * 0.045,
        marginTop: 'auto', // Push to bottom if space allows
        fontFamily: 'ProximaNova-Regular',
        flexWrap: 'wrap', // Allow text wrapping
    },
    featureCardDescriptionLastDonation: {
        fontSize: width * 0.035, // Responsive font size
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: width * 0.045,
        fontFamily: 'ProximaNova-Regular',
        flexWrap: 'wrap', // Allow text wrapping
    },
    icon: {
        width: width * 0.07, // Responsive icon size
        height: width * 0.063,
        maxWidth: 32,
        maxHeight: 28,
        alignSelf: 'flex-start', // Keep icon at top
    }
}); 