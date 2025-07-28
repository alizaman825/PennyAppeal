import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

interface FeatureCardProps {
    title: string;
    description: string;
    iconName: any;
    color?: string;
    lastDonation?: string;
}

export const FeatureCard = ({title, description, iconName, color = "#FF6B35", lastDonation} : FeatureCardProps) => (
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
                <Ionicons name={iconName} size={24} color={color}/>
            </View>
        </LinearGradient>
    </View>
);

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    featureCard: {
        width: width * 0.43,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6.38
        },
        shadowOpacity: 0.11,
        shadowRadius: 15.22,
        elevation: 5,
        height: 100
    },
    gradientBackground: {
        borderRadius: 16,
        padding: 15,
        flex: 1
    },
    featureCardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    featureCardText: {
        flex: 1,
    },
    featureCardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'rgba(0, 0, 0, 0.8)',
        marginBottom: 8,
        fontFamily: 'ProximaNova-Bold'
    },
    featureCardDescription: {
        fontSize: 14,
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: 18,
        marginTop: 16,
        fontFamily: 'ProximaNova-Regular'
    },
    featureCardDescriptionLastDonation: {
        fontSize: 14,
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: 18,
        fontFamily: 'ProximaNova-Regular'
    }
}); 