import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StatusBar, Platform, StyleSheet
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ScreenWrapper from '../components/ScreenWrapper';
import C from '../constants/colors';

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.homeHeader}>
          <View style={styles.profileInfo}>
            <View style={styles.avatarCircle} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.greetingText}>Good Morning</Text>
              <Text style={styles.nameText}>Luiz Sandock</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.navCircleBtn}>
            <Icon name="notifications-outline" size={20} color={C.text} />
          </TouchableOpacity>
        </View>

        <Text style={styles.heroTitle}>How can I support{"\n"}you today, Luiz?</Text>

        {/* Main Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.gridLeftCol}>
            <TouchableOpacity style={styles.gridCardSmall}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.iconBoxImage}><Icon name="image" size={16} color="#F59E0B" /></View>
              </View>
              <Text style={styles.cardTitle}>Image</Text>
              <Text style={styles.cardSubtitle}>Image{"\n"}Generator</Text>
              <Icon name="arrow-forward" size={16} color={C.text} style={styles.cardArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.gridCardSmall}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.iconBoxVoice}><Icon name="mic" size={16} color="#EF4444" /></View>
              </View>
              <Text style={styles.cardTitle}>Voice</Text>
              <Text style={styles.cardSubtitle}>Voice to text{"\n"}Assistant</Text>
              <Icon name="arrow-forward" size={16} color={C.text} style={styles.cardArrow} />
            </TouchableOpacity>
          </View>

          <View style={styles.gridRightCol}>
            <TouchableOpacity style={styles.gridCardLarge}>
              <View style={styles.iconBoxChat}><Icon name="chatbubble" size={16} color={C.purple} /></View>
              <Text style={styles.cardTitleLarge}>Talk to AI{"\n"}assistant</Text>
              <Text style={styles.cardSubtitle}>Let's try it now</Text>
              <View style={styles.darkButton}>
                <Text style={styles.darkButtonText}>Start Talking</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Topics Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Topics</Text>
          <Text style={styles.sectionLink}>See All</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          <View style={[styles.chip, styles.chipActive]}><Text style={styles.chipTextActive}>Health</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Develop</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Daily life</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Business</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Web Design</Text></View>
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.articlesScroll}>
          <View style={styles.articleCard}>
            <Text style={styles.articleTitle}>Why is{"\n"}sleep important?</Text>
            <Text style={styles.articleDesc}>Quality sleep helps repair the body...</Text>
            <View style={styles.articleFooter}>
              <Text style={styles.articleDiscover}>Discover</Text>
              <Icon name="chevron-forward" size={14} color={C.text} />
            </View>
          </View>
          <View style={styles.articleCard}>
            <Text style={styles.articleTitle}>What is{"\n"}blood pressure?</Text>
            <Text style={styles.articleDesc}>Blood pressure measures the force of blood...</Text>
            <View style={styles.articleFooter}>
              <Text style={styles.articleDiscover}>Discover</Text>
              <Icon name="chevron-forward" size={14} color={C.text} />
            </View>
          </View>
        </ScrollView>
        <View style={{ height: 120 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 24, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 20, paddingBottom: 120 },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  profileInfo: { flexDirection: 'row', alignItems: 'center' },
  avatarCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E5E5EA' },
  greetingText: { fontSize: 13, color: C.subText, marginBottom: 2 },
  nameText: { fontSize: 16, fontWeight: '700', color: C.text },
  heroTitle: { fontSize: 32, fontWeight: '800', color: C.text, lineHeight: 40, letterSpacing: -0.5, marginBottom: 32 },
  navCircleBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  gridContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  gridLeftCol: { width: '48%', justifyContent: 'space-between' },
  gridRightCol: { width: '48%' },
  gridCardSmall: { backgroundColor: '#FFF', borderRadius: 24, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 16, elevation: 2, height: 140, justifyContent: 'space-between' },
  gridCardLarge: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 16, elevation: 2, height: 296, justifyContent: 'space-between' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between' },
  iconBoxImage: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center' },
  iconBoxVoice: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#FEE2E2', justifyContent: 'center', alignItems: 'center' },
  iconBoxChat: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#F3E8FF', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginTop: 8 },
  cardTitleLarge: { fontSize: 22, fontWeight: '700', color: C.text, marginBottom: 8 },
  cardSubtitle: { fontSize: 12, color: C.subText, lineHeight: 18 },
  cardArrow: { alignSelf: 'flex-end', marginTop: 4 },
  darkButton: { backgroundColor: C.darkBtn, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 24 },
  darkButtonText: { color: '#FFF', fontSize: 13, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: C.text },
  sectionLink: { fontSize: 14, color: C.subText },
  chipScroll: { marginBottom: 20, paddingBottom: 8 },
  chip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#FFF', marginRight: 12, borderWidth: 1, borderColor: '#F0F0F0', justifyContent: 'center' },
  chipActive: { backgroundColor: C.darkBtn, borderColor: C.darkBtn },
  chipText: { fontSize: 14, color: C.text, fontWeight: '500' },
  chipTextActive: { fontSize: 14, color: '#FFF', fontWeight: '500' },
  articlesScroll: { paddingRight: 24, paddingBottom: 24 },
  articleCard: { width: 160, height: 180, backgroundColor: '#FFF', padding: 20, borderRadius: 24, marginRight: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 10, justifyContent: 'space-between' },
  articleTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: 8 },
  articleDesc: { fontSize: 12, color: C.subText, lineHeight: 18 },
  articleFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  articleDiscover: { fontSize: 13, fontWeight: '600', color: C.text },
});
