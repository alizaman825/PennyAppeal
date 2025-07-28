import { StyleSheet, View } from 'react-native';

// Fixed light background for web and Android
export default function TabBarBackground() {
  return (
    <View
      style={{
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#FFFFFF',
      }}
    />
  );
}

export function useBottomTabOverflow() {
  return 0;
}
