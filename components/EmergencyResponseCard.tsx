import { Ionicons } from '@expo/vector-icons';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';

const { width, height } = Dimensions.get('window');

interface EmergencyResponseCardProps {
    title: string;
    imageUrl?: string;
    donors?: string;
    onPress?: () => void;
}

const EmergencyResponseCard = ({
    title,
    imageUrl,
    donors = "250 Donors",
    onPress
}: EmergencyResponseCardProps) => (
    <View style={styles.emergencyCard}>
        <Image 
            source={imageUrl ? { uri: imageUrl } : require('../assets/images/background.png')} 
            style={styles.emergencyImage}
        />
        <View style={styles.emergencyOverlay}>
            {/* Curved oval shape on the left side */}
            <View style={styles.curvedOval} />
            
            <View style={styles.emergencyContent}>
                <Text style={styles.emergencyTitle}>{title}</Text>
                <View style={styles.emergencyDonors}>
                    <Ionicons name="people" size={16} color="rgba(91, 96, 109, 0.7)" />
                    <Text style={styles.emergencyDonorsText}>{donors}</Text>
                </View>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    emergencyCard: {
        width: width * 0.85, // Responsive width (85% of screen)
        height: height * 0.25, // Responsive height (25% of screen)
        minWidth: 280,
        minHeight: 180,
        maxWidth: 400,
        maxHeight: 220,
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
        marginVertical: 8,
        alignSelf: 'center'
    },
    emergencyImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover'
    },
    emergencyOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.1, // Responsive overlay height
        minHeight: 70,
        maxHeight: 90,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        flexDirection: 'row',
        alignItems: 'center'
    },
    curvedOval: {
        width: width * 0.15, // Responsive oval width
        height: height * 0.05, // Responsive oval height
        minWidth: 50,
        minHeight: 35,
        maxWidth: 70,
        maxHeight: 45,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 20,
        marginLeft: -(width * 0.075), // Half of width for proper positioning
        marginRight: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 2,
            height: 0
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
    },
    emergencyContent: {
        flex: 1,
        paddingRight: 20,
        paddingVertical: 15
    },
    emergencyTitle: {
        fontSize: width * 0.045, // Responsive font size
        fontWeight: 'bold',
        color: Colors.textDark,
        marginBottom: 6,
        fontFamily: Fonts.ProximaNova.Bold,
        lineHeight: width * 0.055
    },
    emergencyDonors: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    emergencyDonorsText: {
        fontSize: width * 0.035, // Responsive font size
        color: 'rgba(91, 96, 109, 0.7)',
        fontFamily: Fonts.ProximaNova.Regular
    }
}); 

export default EmergencyResponseCard; 