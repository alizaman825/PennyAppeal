export interface FeatureCardData {
  title: string;
  description: string;
  lastDonation: string;
  iconName: string;
}

export interface DonationGoalData {
  currentAmount: number;
  goalAmount: number;
  goalText: string;
  progressPercentage: number;
  secondaryProgressPercentage: number;
}

export interface CalculatorData {
  title: string;
  iconName: string;
}

export interface CampaignCardData {
  title: string;
  image: any;
  donors: string;
  width?: number;
}

export interface FeaturedCauseCardData {
  title: string;
  image: any;
}

export interface EventData {
  title: string;
  image: any;
  donors: string;
}

export const FEATURE_CARDS: FeatureCardData[] = [
  {
    title: "Round up",
    description: "$25 Round Up",
    lastDonation: "Last month",
    iconName: "card"
  },
  {
    title: "Quick Donate",
    description: "5 Days Since",
    lastDonation: "Last donation",
    iconName: "flash"
  },
  {
    title: "Akhirah Portfolio",
    description: "5 Campaigns",
    lastDonation: "Supported",
    iconName: "pie-chart"
  },
  {
    title: "Auto Donate",
    description: "$250 Monthly",
    lastDonation: "Palestine Relief",
    iconName: "refresh"
  }
];

export const DONATION_GOAL: DonationGoalData = {
  currentAmount: 450,
  goalAmount: 1000,
  goalText: "2024 donation goal",
  progressPercentage: 40,
  secondaryProgressPercentage: 55
};

export const CALCULATORS: CalculatorData[] = [
  {
    title: "Zakat",
    iconName: "cube"
  },
  {
    title: "Fidya",
    iconName: "heart"
  },
  {
    title: "Aqiqah",
    iconName: "paw"
  },
  {
    title: "Kafarrah",
    iconName: "gift"
  }
];

export const EMERGENCY_CAMPAIGNS: CampaignCardData[] = [
  {
    title: "Donate for Pakistan Flood",
    image: require('@/assets/images/emer1.png'),
    donors: "250 Donors"
  },
  {
    title: "Donate for Pakistan Flood",
    image: require('@/assets/images/emer1.png'),
    donors: "250 Donors"
  }
];

export const FEATURED_CAMPAIGNS: CampaignCardData[] = [
  {
    title: "Education Fund",
    image: require('@/assets/images/background.png'),
    donors: "420 Donors",
    width: 0.4
  },
  {
    title: "Medical Aid",
    image: require('@/assets/images/background.png'),
    donors: "350 Donors",
    width: 0.4
  },
  {
    title: "Medical Aid",
    image: require('@/assets/images/background.png'),
    donors: "350 Donors",
    width: 0.4
  }
];

export const FEATURED_CAUSES: FeaturedCauseCardData[] = [
  {
    title: "Winter Relief For Yemen, Libya, Palestine",
    image: require('@/assets/images/pakistan-flood.png')
  },
  {
    title: "Emergency Food Aid for Gaza Children",
    image: require('@/assets/images/pakistan-flood.png')
  },
  {
    title: "Clean Water Project for Bangladesh",
    image: require('@/assets/images/pakistan-flood.png')
  },
  {
    title: "Medical Relief for Syria",
    image: require('@/assets/images/pakistan-flood.png')
  }
];

export const EVENTS: EventData[] = [
  {
    title: "Help Gaza Children",
    image: require('@/assets/images/event1.png'),
    donors: "320 Donors"
  },
  {
    title: "Help Gaza Children",
    image: require('@/assets/images/event1.png'),
    donors: "320 Donors"
  },
  {
    title: "Help Gaza Children",
    image: require('@/assets/images/event1.png'),
    donors: "320 Donors"
  }
]; 