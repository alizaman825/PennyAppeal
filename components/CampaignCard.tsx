import React from 'react';
import { Dimensions, Image, Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

interface CampaignCardProps {
  title: string;
  image: any; // Can be require() or { uri: string }
  donors?: string;
  onPress?: () => void;
  width?: number; // Custom width prop
  showDonors?: boolean; // Control whether to show donor count
}

const CampaignCard = ({ 
  title, 
  image, 
  donors = "250 Donors",
  width: customWidth,
  showDonors = true
}: CampaignCardProps) => {
  return (
    <View style={[styles.cardContainer, ...(customWidth ? [{ width: customWidth }] : [])]}>
      {/* ImageBackground with top and bottom right rounded corners */}
      <Image
        source={image}
        style={styles.imageStyle}
        // imageStyle={styles.imageStyle}
      />
        {/* White info box with bottom rounded corners */}
        <View style={styles.infoContainer}>
          <Text style={styles.title}>{title}</Text>
          {showDonors && (
            <View style={styles.donorRow}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path
                  fill="#444"
                  d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                />
              </Svg>
              <Text style={styles.donorText}>{donors}</Text>
            </View>
          )}
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: width * 0.8,
    alignSelf: 'center',
    marginBottom: 16, // Add space for shadow
    backgroundColor: 'white',
    borderRadius: 25,
    height: height * 0.3, // Responsive height (30% of screen)
    minHeight: 220,
    maxHeight: 280,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  imageBackground: {
    width: '100%',
    height: 10,
    justifyContent: 'flex-end',
    borderTopRightRadius: 25,
  },
  imageStyle: {
    borderBottomRightRadius: 80,
    width: '100%',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: width * 0.04, // Responsive padding
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    borderTopLeftRadius: 25,
    height: height * 0.11, // Responsive height (12% of screen)
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  
  title: {
    fontSize: width * 0.045, // Responsive font size
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
  },
  donorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  donorText: {
    marginLeft: 8,
    fontSize: width * 0.035, // Responsive font size
    color: '#444',
  },
});

export default CampaignCard;
