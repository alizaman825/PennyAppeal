import { Ionicons } from '@expo/vector-icons';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

interface CalculatorButtonProps {
    title: string;
    iconName: any;
}

export const CalculatorButton = ({title, iconName} : CalculatorButtonProps) => (
    <View style={styles.calculatorButton}>
        <View style={styles.calculatorIcon}>
            <Ionicons name={iconName} size={32} color="#4A7C59"/>
        </View>
        <Text style={styles.calculatorText}>{title}</Text>
    </View>
);

const width = Dimensions.get('window').width;
const styles = StyleSheet.create({
    calculatorButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 20,
        width: width * 0.28,
        borderRadius: 11,
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5
    },
    calculatorIcon: {
        marginBottom: 10
    },
    calculatorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#5A606D',
        fontFamily: 'ProximaNova-Bold'
    }
}); 