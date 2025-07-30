import React from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

interface CampaignCardProps {
  image: any;
  title: string;
  donors?: string;
}

const CampaignCard = ({ image, title, donors }: CampaignCardProps) => (
  <View style={styles.cardContainer}>
    <View style={styles.imageContainer}>
      <Image
        source={image}
        resizeMode="cover"
        style={styles.emergencyImage}
      />
      <ImageBackground
        source={require("@/assets/images/union.png")}
        resizeMode="stretch"
        style={styles.emergencyOverlay}
      >
        <View style={styles.contentContainer}>
          <Text numberOfLines={2} style={styles.title}>
            {title}
          </Text>
          {donors ? (
            <View style={styles.donorInfo}>
              <Image
                source={require("@/assets/images/peopleion.png")}
                style={styles.peopleIcon}
              />
              <Text style={styles.donorText}>{donors} Donors</Text>
            </View>
          ) : null}
        </View>
      </ImageBackground>
    </View>
  </View>
);

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "white",
    borderRadius: wp("4.55%"),
    marginBottom: hp("0.71%"),
    width: wp("73.64%"),
    height: hp("25.1%"),
    marginRight: wp("1%"),
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  imageContainer: {
    width: "100%",
    height: hp("15.69%"),
    borderTopLeftRadius: wp("4.55%"),
    borderTopRightRadius: wp("4.55%"),
    borderBottomRightRadius: wp("22.73%"),
  },

  emergencyImage: {
    width: "100%",
    height: hp("19.04%"),
    borderBottomRightRadius: wp("12.18%"),
  },

  emergencyOverlay: {
    width: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    top: hp("13.81%"),
    height: hp("7.85%"),
  },

  contentContainer: {
    marginTop: hp("4.18%"),
    paddingHorizontal: wp("4.55%"),
    flex: 1,
  },

  title: {
    color: "#3B3F49",
    fontSize: 16,
    fontFamily: "ProximaNovaRegular",
    fontWeight: "600",
    marginBottom: hp("0.84%"),
  },

  donorInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1.14%"),
  },

  peopleIcon: {
    width: wp("4.55%"),
    height: wp("4.55%"),
    tintColor: "#5A606D",
  },

  donorText: {
    color: "#5A606D",
    fontSize: 14,
    fontFamily: "ProximaNovaRegular",
    fontWeight: "600",
  },
});

export default CampaignCard;
