import { Dimensions, Image, Platform, StyleSheet, Text, View } from 'react-native';

interface CalculatorButtonProps {
    title: string;
    iconName: string;
}

export const CalculatorButton = ({title, iconName} : CalculatorButtonProps) => {
    const getIconSource = (iconName: string) => {
        switch (iconName) {
            case 'cube':
                return require('@/assets/images/zakat.png');
            case 'heart':
                return require('@/assets/images/fidya.png');
            case 'paw':
                return require('@/assets/images/aqiqa.png');
            case 'gift':
                return require('@/assets/images/kafarrah.png');
            default:
                return require('@/assets/images/zakat.png');
        }
    };

    return (
        <View style={styles.calculatorButton}>
            <View style={styles.calculatorIcon}>
                <Image 
                    source={getIconSource(iconName)} 
                    style={styles.icon}
                    resizeMode="contain"
                />
            </View>
            <Text style={styles.calculatorText}>{title}</Text>
        </View>
    );
};

const width = Dimensions.get('window').width;
const styles = StyleSheet.create({
    calculatorButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 20,
        width: width * 0.28,
        borderRadius: 11,
        backgroundColor: '#FFFFFF',
        borderWidth: 0,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.35,
                shadowRadius: 10,
            },
            android: {
                elevation: 20,
            },
        }),
    },
    calculatorIcon: {
        marginBottom: 10
    },
    icon: {
        width: 52.57,
        height: 48
    },
    calculatorText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#5A606D',
        fontFamily: 'ProximaNova-Bold'
    }
}); 