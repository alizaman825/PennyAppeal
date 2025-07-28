import { Dimensions, Image, Platform, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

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

const styles = StyleSheet.create({
    calculatorButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: height * 0.025, // Responsive padding
        width: width * 0.28,
        borderRadius: 11,
        backgroundColor: '#FFFFFF',
        borderWidth: 0,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 16 },
                shadowOpacity: 0.5,
                shadowRadius: 20,
            },
            android: {
                elevation: 25,
            },
        }),
    },
    calculatorIcon: {
        marginBottom: height * 0.012 // Responsive margin
    },
    icon: {
        width: width * 0.13, // Responsive icon width
        height: width * 0.12, // Responsive icon height
        maxWidth: 60,
        maxHeight: 55
    },
    calculatorText: {
        fontSize: width * 0.04, // Responsive font size
        fontWeight: 'bold',
        color: '#5A606D',
        fontFamily: 'ProximaNova-Bold'
    }
}); 