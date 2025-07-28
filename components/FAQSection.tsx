import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export const FAQSection = () => (
    <View style={styles.faqSection}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        <Ionicons name="chevron-forward" color="#FFFFFF" size={15} fontWeight='bold' />
    </View>
);

const styles = StyleSheet.create({
    faqSection: {
        backgroundColor: '#FF9C27',
        marginHorizontal: 20,
        marginVertical: 35,
        padding: 20,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    faqTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        fontFamily: 'ProximaNova-Bold'
    }
}); 