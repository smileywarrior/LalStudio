// Shared UI Component: ScreenWrapper (gradient background)
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { StyleSheet } from 'react-native';

const ScreenWrapper = ({ children }) => (
  <LinearGradient
    colors={['#FFFFFF', '#F6EDFE', '#EDF9EE']}
    locations={[0, 0.45, 1]}
    start={{ x: 0, y: 0 }}
    end={{ x: 0.8, y: 1 }}
    style={styles.container}
  >
    {children}
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
});

export default ScreenWrapper;
