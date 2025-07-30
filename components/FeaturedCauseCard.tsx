import React from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import { RFValue } from 'react-native-responsive-fontsize';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface CauseFeatureCardProps {
  image: any;
  title: string;
}

const FeaturedCauseCard = ({ image, title }: CauseFeatureCardProps) => (
  <View style={styles.cardContainer}>
    <View style={styles.imageContainer}>
      <Image
        source={image}
        resizeMode="cover"
        style={styles.causeImage}
      />
      <ImageBackground
        source={require("@/assets/images/union2.png")}
        resizeMode="stretch"
        style={styles.causeOverlay}
      >
        <View style={styles.contentContainer}>
          <Text 
            numberOfLines={2}
            style={[styles.title, styles.titleHeight]}
          >
            {title}
          </Text>
        </View>
      </ImageBackground>
    </View>
  </View>
);

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    marginBottom: hp('0.31%'),
    width: wp('38.64%'),
    height: hp('21.44%'),
    marginRight: wp('3.41%'),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderRadius: wp('5.68%'),
    overflow: "hidden",
  },
  
  imageContainer: {
    width: "100%",
    height: hp('10.46%'),
    borderTopLeftRadius: wp('5.68%'),
    borderTopRightRadius: wp('5.68%'),
  },
  
  causeImage: {
    width: "100%",
    height: hp('17.26%'),
    borderBottomRightRadius: wp('8.05%'),
  },
  
  causeOverlay: {
    width: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    top: hp('12.5%'),
    height: hp('7.68%'),
  },
  
  contentContainer: {
    marginTop: hp('3.14%'),
    paddingHorizontal: wp('4.55%'),
  },
  
  title: {
    color: '#5A606D',
    fontSize: RFValue(12, hp('100%')),
    fontFamily: 'ProximaNovaRegular',
    fontWeight: '600',
  },
  
  titleHeight: {
    height: hp('6.28%'),
  },
});

export default FeaturedCauseCard;