import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

interface FeatureCardProps {
    title: string;
    description: string;
    iconName: string;
    color?: string;
    lastDonation?: string;
}

const { width, height } = Dimensions.get('window');

export const FeatureCard = ({ title, description, iconName, color = "#FF6B35", lastDonation }: FeatureCardProps) => {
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
            <View style={styles.cardBackground}>
                <View style={styles.headerRow}>
                    <Text style={styles.featureCardTitle}>{title}</Text>
                    <Image 
                        source={getIconSource(iconName)} 
                        style={styles.icon}
                        resizeMode="contain"
                    />
                </View>
                <View style={styles.descriptionContainer}>
                    <Text style={styles.featureCardDescription}>{description}</Text>
                    {lastDonation && (
                        <Text style={styles.featureCardDescriptionLastDonation}>{lastDonation}</Text>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    featureCard: {
        width: width * 0.44,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8
        },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 8,
        minHeight: height * 0.1,
        backgroundColor: '#FFFFFF',
    },
    cardBackground: {
        borderRadius: 16,
        padding: width * 0.035,
        flex: 1,
        justifyContent: 'space-between',
        minHeight: height * 0.08,
        backgroundColor: '#FFFFFF',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    descriptionContainer: {
        marginTop: 'auto',
    },
    featureCardTitle: {
        fontSize: width * 0.035,
        fontWeight: 'bold',
        color: 'rgba(0, 0, 0, 0.8)',
        flex: 1,
        flexWrap: 'wrap',
    },
    featureCardDescription: {
        fontSize: width * 0.03,
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: width * 0.04,
        flexWrap: 'wrap',
        marginBottom: 4,
    },
    featureCardDescriptionLastDonation: {
        fontSize: width * 0.03,
        color: 'rgba(0, 0, 0, 0.5)',
        lineHeight: width * 0.04,
        flexWrap: 'wrap',
    },
    icon: {
        width: width * 0.06,
        height: width * 0.055,
        maxWidth: 28,
        maxHeight: 24,
    }
}); 