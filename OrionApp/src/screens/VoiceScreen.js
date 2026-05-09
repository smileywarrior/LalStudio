import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Voice from '@react-native-voice/voice';
import Tts from 'react-native-tts';
import ScreenWrapper from '../components/ScreenWrapper';
import TopNav from '../components/TopNav';
import C from '../constants/colors';
import { processWithGroq } from '../services/groqService';

export default function VoiceScreen() {
  const [recognizedText, setRecognizedText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  useEffect(() => {
    Voice.onSpeechStart = () => setIsListening(true);
    Voice.onSpeechEnd = () => setIsListening(false);
    Voice.onSpeechResults = (e) => {
      const text = e.value[0];
      setRecognizedText(text);
      handleAIProcess(text);
    };
    Voice.onSpeechPartialResults = (e) => setRecognizedText(e.value[0]);
    Voice.onSpeechError = () => setIsListening(false);

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const handleAIProcess = async (text) => {
    setAiResponse('Thinking...');
    const result = await processWithGroq(text);
    setAiResponse(result.message);
    if (result.success) {
      Tts.speak(result.message);
    }
  };

  const toggleListening = async () => {
    if (isListening) {
      await Voice.stop();
    } else {
      setRecognizedText('');
      setAiResponse('');
      try {
        await Voice.start('en-US');
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <ScreenWrapper>
      <TopNav title="Voice Analysis" />
      <View style={styles.voiceContent}>
        <Text style={styles.listeningText}>
          {isListening ? 'Listening...' : 'Tap microphone to speak'}
        </Text>
        <View style={[styles.voicePlaceholderCircle, isListening && { borderColor: C.purple, borderWidth: 2 }]} />

        <Text style={styles.voiceTranscriptionLight}>
          {recognizedText ? recognizedText : 'Your live voice text will appear here...'}
        </Text>

        {aiResponse ? (
          <Text style={[styles.voiceTranscriptionLight, { marginTop: 20, color: C.purple, fontWeight: 'bold' }]}>
            AI: {aiResponse}
          </Text>
        ) : null}

        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1163/1163503.png' }}
          style={[styles.waveformIcon, isListening && { tintColor: C.purple }]}
        />

        <View style={styles.voiceActionRow}>
          <TouchableOpacity style={styles.voiceSideBtn}>
            <Icon name="grid-outline" size={24} color={C.text} />
          </TouchableOpacity>

          <View style={styles.voiceMicWrapper}>
            <TouchableOpacity
              style={[styles.voiceMicBtn, isListening && { backgroundColor: 'red' }]}
              onPress={toggleListening}
            >
              <Icon name={isListening ? 'stop' : 'mic'} size={32} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.pushToSpeakText}>{isListening ? 'Stop' : 'Push to speak'}</Text>
          </View>

          <TouchableOpacity style={styles.voiceSideBtn}>
            <Icon name="images-outline" size={24} color={C.text} />
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  voiceContent: { flex: 1, alignItems: 'center', paddingTop: 40 },
  listeningText: { fontSize: 16, color: C.subText, marginBottom: 40 },
  voicePlaceholderCircle: { width: 220, height: 220, borderRadius: 110, backgroundColor: '#E5E5EA', marginBottom: 40 },
  voiceTranscriptionLight: { fontSize: 28, color: C.subText, textAlign: 'center', paddingHorizontal: 32, lineHeight: 38 },
  waveformIcon: { width: 60, height: 30, opacity: 0.3, marginTop: 40, resizeMode: 'contain' },
  voiceActionRow: { flexDirection: 'row', alignItems: 'center', position: 'absolute', bottom: 50, width: '100%', justifyContent: 'space-evenly' },
  voiceSideBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', elevation: 2 },
  voiceMicWrapper: { alignItems: 'center' },
  voiceMicBtn: { width: 80, height: 80, borderRadius: 40, backgroundColor: C.purple, justifyContent: 'center', alignItems: 'center', shadowColor: C.purple, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 8 },
  pushToSpeakText: { fontSize: 12, color: C.text, fontWeight: '600', marginTop: 12 },
});
