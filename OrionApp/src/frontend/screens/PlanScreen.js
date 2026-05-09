// FRONTEND SCREEN: Plan / Pricing
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ScreenWrapper from '../components/ScreenWrapper';
import TopNav from '../components/TopNav';
import C from '../constants/colors';

export default function PlanScreen() {
  return (
    <ScreenWrapper>
      <TopNav title="Select Plan" />
      <ScrollView contentContainerStyle={styles.planScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.planIconPlaceholder} />
        <Text style={styles.planTitle}>Orion Premium</Text>
        <Text style={styles.planSubtitle}>Unlock full potential and enjoy smarter{"\n"}features with Nova Plus.</Text>

        <View style={styles.toggleContainer}>
          <View style={styles.toggleActive}><Text style={styles.toggleTextActive}>Monthly</Text></View>
          <View style={styles.toggleInactive}><Text style={styles.toggleText}>Yearly</Text></View>
        </View>

        <View style={styles.pricingCard}>
          <Text style={styles.pricingTier}>Professional</Text>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: 12 }}>
            <Text style={styles.priceAmount}>$42</Text>
            <Text style={styles.pricePeriod}>/month</Text>
          </View>
          <Text style={styles.pricingTierTitle}>Orion Premium</Text>
          <Text style={styles.pricingDesc}>Boost your workflow with smarter tools, faster responses, and premium creative features.</Text>
          <Text style={styles.includesTitle}>This plan includes</Text>
          <View style={styles.checkItem}><Icon name="checkmark" size={16} color={C.text} /><Text style={styles.checkText}>Unlimited conversations & projects</Text></View>
          <View style={styles.checkItem}><Icon name="checkmark" size={16} color={C.text} /><Text style={styles.checkText}>Advanced AI image generation (150/day)</Text></View>
          <View style={styles.checkItem}><Icon name="checkmark" size={16} color={C.text} /><Text style={styles.checkText}>Priority access to new updates</Text></View>
          <View style={styles.checkItem}><Icon name="checkmark" size={16} color={C.text} /><Text style={styles.checkText}>24/7 premium support</Text></View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.continueBtnWrapper}>
        <TouchableOpacity style={styles.continueBtn}>
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  planScroll: { paddingHorizontal: 24, alignItems: 'center' },
  planIconPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#E5E5EA', marginTop: 20, marginBottom: 24 },
  planTitle: { fontSize: 24, fontWeight: '800', color: C.text, marginBottom: 12 },
  planSubtitle: { fontSize: 15, color: C.subText, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  toggleContainer: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 30, padding: 4, marginBottom: 32 },
  toggleActive: { backgroundColor: C.purple, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 26 },
  toggleInactive: { paddingHorizontal: 24, paddingVertical: 12 },
  toggleTextActive: { color: '#FFF', fontWeight: '600', fontSize: 15 },
  toggleText: { color: C.text, fontWeight: '600', fontSize: 15 },
  pricingCard: { width: '100%', backgroundColor: '#FFF', borderRadius: 32, padding: 32, elevation: 4 },
  pricingTier: { fontSize: 15, fontWeight: '700', color: C.text, marginBottom: 8 },
  priceAmount: { fontSize: 40, fontWeight: '800', color: C.text },
  pricePeriod: { fontSize: 15, color: C.subText, marginLeft: 4 },
  pricingTierTitle: { fontSize: 18, fontWeight: '700', color: C.text, marginTop: 24, marginBottom: 8 },
  pricingDesc: { fontSize: 14, color: C.subText, lineHeight: 22, marginBottom: 32 },
  includesTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: 16 },
  checkItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  checkText: { fontSize: 14, color: C.text, marginLeft: 12 },
  continueBtnWrapper: { position: 'absolute', bottom: Platform.OS === 'ios' ? 32 : 24, left: 24, right: 24 },
  continueBtn: { backgroundColor: C.purple, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  continueBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
