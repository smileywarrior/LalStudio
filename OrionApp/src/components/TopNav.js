// Shared UI Component: TopNav header bar
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import C from '../constants/colors';

const TopNav = ({ title }) => (
  <View style={styles.topNav}>
    <TouchableOpacity style={styles.navCircleBtn}>
      <Icon name="chevron-back" size={20} color={C.text} />
    </TouchableOpacity>
    <Text style={styles.navTitle}>{title}</Text>
    <TouchableOpacity style={styles.navCircleBtn}>
      <Icon name="menu-outline" size={20} color={C.text} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 16 : 16,
    paddingBottom: 8,
  },
  navCircleBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#FFF',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05, shadowRadius: 10, elevation: 2,
  },
  navTitle: { fontSize: 18, fontWeight: '600', color: C.text },
});

export default TopNav;
