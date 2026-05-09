// FRONTEND SCREEN: Chat
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ScreenWrapper from '../components/ScreenWrapper';
import TopNav from '../components/TopNav';
import C from '../constants/colors';

export default function ChatScreen() {
  return (
    <ScreenWrapper>
      <TopNav title="Smart Chat" />
      <ScrollView contentContainerStyle={styles.chatScroll}>
        <View style={styles.chatRowRight}>
          <View style={styles.audioBubble}>
            <Icon name="play-circle" size={28} color="#FFF" />
            <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1163/1163503.png' }} style={styles.waveformIcon} />
            <Text style={{ color: '#FFF', fontSize: 12 }}>1:20</Text>
          </View>
        </View>
        <Text style={styles.timeRight}>8:21 PM •</Text>

        <View style={styles.chatRowLeft}>
          <View style={styles.aiAvatarChat}><Icon name="sparkles" size={12} color="#FFF" /></View>
          <View style={styles.aiBubble}>
            <Text style={styles.aiBubbleText}>Tell me about your workout routine and fitness goals so I can create the right plan for you.</Text>
          </View>
        </View>
        <Text style={styles.timeLeft}>8:21 PM</Text>

        <View style={styles.chatRowRight}>
          <View style={styles.userBubble}>
            <Text style={styles.userBubbleText}>Can you help me create a weekly fitness plan?</Text>
          </View>
        </View>
        <Text style={styles.timeRight}>8:20 PM •</Text>

        <View style={styles.chatRowLeft}>
          <View style={styles.aiAvatarChat}><Icon name="sparkles" size={12} color="#FFF" /></View>
          <View style={styles.aiBubble}>
            <Text style={styles.aiBubbleText}>Of course! Let's create your weekly fitness plan.</Text>
            <Text style={styles.aiBubbleTextBold}>Your fitness goals</Text>
            <Text style={styles.aiBubbleTextBold}>Your current activity level</Text>
            <Text style={styles.aiBubbleTextBold}>I'll create your weekly plan!</Text>
          </View>
        </View>
        <Text style={styles.timeLeft}>8:21 PM</Text>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.chatInputContainer}>
        <TextInput style={styles.chatInput} placeholder="Type a message" placeholderTextColor={C.subText} />
        <Icon name="pulse-outline" size={24} color={C.subText} style={{ marginRight: 12 }} />
        <TouchableOpacity style={styles.sendBtn}>
          <Icon name="arrow-up" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  chatScroll: { padding: 24 },
  chatRowRight: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 4 },
  chatRowLeft: { flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 4, alignItems: 'flex-end' },
  audioBubble: { backgroundColor: C.darkBtn, borderRadius: 24, borderBottomRightRadius: 4, padding: 12, flexDirection: 'row', alignItems: 'center' },
  waveformIcon: { width: 80, height: 20, marginHorizontal: 10, resizeMode: 'contain', tintColor: '#FFF' },
  timeRight: { fontSize: 11, color: C.subText, alignSelf: 'flex-end', marginBottom: 24 },
  timeLeft: { fontSize: 11, color: C.subText, alignSelf: 'flex-start', marginLeft: 44, marginBottom: 24 },
  aiAvatarChat: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.purple, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  aiBubble: { backgroundColor: '#FFF', borderRadius: 24, borderBottomLeftRadius: 4, padding: 16, maxWidth: '75%' },
  aiBubbleText: { fontSize: 15, color: C.text, lineHeight: 22 },
  aiBubbleTextBold: { fontSize: 15, color: C.text, fontWeight: '700', lineHeight: 22, marginTop: 8 },
  userBubble: { backgroundColor: C.darkBtn, borderRadius: 24, borderBottomRightRadius: 4, padding: 16, maxWidth: '75%' },
  userBubbleText: { fontSize: 15, color: '#FFF', lineHeight: 22 },
  chatInputContainer: { position: 'absolute', bottom: Platform.OS === 'ios' ? 32 : 24, left: 24, right: 24, backgroundColor: '#FFF', borderRadius: 32, flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 8, height: 60, elevation: 5 },
  chatInput: { flex: 1, height: '100%', fontSize: 15, color: C.text },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.purple, justifyContent: 'center', alignItems: 'center' },
});
