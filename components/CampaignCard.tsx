import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

interface CampaignCardProps {
    title: string;
    image: any;
    donors?: string;
}

export const CampaignCard = ({title, image, donors = "250 Donors"} : CampaignCardProps) => (
    <View style={styles.campaignCard}>
        <Image source={image} style={styles.campaignImage} />
        <View style={styles.campaignOverlay}>
            <View style={styles.campaignContent}>
                <Text style={styles.campaignTitle}>{title}</Text>
                <View style={styles.campaignDonors}>
                    <Ionicons name="people" size={16} color="rgba(91, 96, 109, 0.7)" />
                    <Text style={styles.campaignDonorsText}>{donors}</Text>
                </View>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    campaignCard: {
        width: 324,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5
    },
    campaignImage: {
        width: '100%',
        height: 183,
        resizeMode: 'cover'
    },
    campaignOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 76,
        backgroundColor: 'rgba(255, 255, 255, 0.9)'
    },
    campaignContent: {
        padding: 20,
        paddingTop: 10
    },
    campaignTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#3B3F49',
        marginBottom: 5,
        fontFamily: 'ProximaNova-Bold'
    },
    campaignDonors: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    campaignDonorsText: {
        fontSize: 14,
        color: 'rgba(91, 96, 109, 0.7)',
        fontFamily: 'ProximaNova-Regular'
    }
}); 