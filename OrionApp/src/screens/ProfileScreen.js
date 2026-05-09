import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, TextInput, Modal, StyleSheet, Platform
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ScreenWrapper from '../components/ScreenWrapper';
import TopNav from '../components/TopNav';
import C from '../constants/colors';
import { globalState } from '../config/globalState';
import { signInWithGoogle } from '../services/googleAuthService';

export default function ProfileScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [driveToken, setDriveToken] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState(globalState.groqApiKey);

  const saveConfigurations = () => {
    globalState.groqApiKey = apiKeyInput.trim();
    setModalVisible(false);
    alert('Settings Saved! Your Groq API key is now active.');
  };

  const handleGoogleLogin = async () => {
    const result = await signInWithGoogle();
    if (result.success) {
      setDriveToken('Connected: ' + result.email);
      alert('Success! Google Drive connected for: ' + result.email);
    } else {
      alert(result.message);
    }
  };

  return (
    <ScreenWrapper>
      <TopNav title="My Profile" />
      <ScrollView contentContainerStyle={styles.profileContent}>

        {/* Profile Header Card */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.profileAvatarMed} />
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={styles.profileNameTxt}>Luiz Sandock</Text>
            <Text style={styles.profileEmailTxt}>lzsandock@gmail.com</Text>
          </View>
          <Icon name="chevron-down" size={20} color={C.text} />
        </View>

        {/* Other Settings */}
        <Text style={styles.groupLabel}>Other Settings</Text>
        <View style={styles.settingsGroup}>
          <View style={styles.settingsRow}>
            <Icon name="person-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Profile Details</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
          <View style={styles.settingsDivider} />
          <View style={styles.settingsRow}>
            <Icon name="lock-closed-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Password</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
          <View style={styles.settingsDivider} />
          <View style={styles.settingsRow}>
            <Icon name="shield-checkmark-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Security Information</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
        </View>

        {/* Connections */}
        <Text style={styles.groupLabel}>Connections</Text>
        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.settingsRow} onPress={() => setModalVisible(true)}>
            <Icon name="cloud-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Cloud & AI Integrations</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </TouchableOpacity>
        </View>

        {/* Support */}
        <Text style={styles.groupLabel}>Support</Text>
        <View style={styles.settingsGroup}>
          <View style={styles.settingsRow}>
            <Icon name="headset-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Support Center</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
          <View style={styles.settingsDivider} />
          <View style={styles.settingsRow}>
            <Icon name="globe-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Language</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
          <View style={styles.settingsDivider} />
          <View style={styles.settingsRow}>
            <Icon name="information-circle-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>About this app</Text>
            <Icon name="chevron-forward" size={18} color={C.subText} />
          </View>
        </View>

        {/* Log Out */}
        <View style={[styles.settingsGroup, { marginTop: 8 }]}>
          <View style={styles.settingsRow}>
            <Icon name="log-out-outline" size={20} color={C.text} style={styles.settingsIcon} />
            <Text style={styles.settingsTxt}>Log out</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Cloud & AI Integrations Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <Text style={styles.modalTitle}>Cloud & AI Integrations</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color={C.text} />
              </TouchableOpacity>
            </View>

            {/* Google Drive */}
            <Text style={styles.inputLabel}>Google Drive Integration</Text>
            {driveToken ? (
              <View style={[styles.textInput, { justifyContent: 'center', backgroundColor: '#EDF9EE', borderColor: '#C6F6D5' }]}>
                <Text style={{ color: '#2F855A', fontWeight: '600' }}>✓ {driveToken}</Text>
              </View>
            ) : (
              <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
                <Icon name="logo-google" size={20} color="#FFF" style={{ marginRight: 10 }} />
                <Text style={styles.googleBtnText}>Connect Google Drive</Text>
              </TouchableOpacity>
            )}

            {/* Groq API Key */}
            <Text style={styles.inputLabel}>Groq API Key</Text>
            <TextInput
              style={styles.textInput}
              placeholder="gsk_..."
              placeholderTextColor={C.subText}
              value={apiKeyInput}
              onChangeText={setApiKeyInput}
              secureTextEntry={true}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveConfigurations}>
              <Text style={styles.saveBtnText}>Save Configurations</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  profileContent: { paddingHorizontal: 24 },
  profileHeaderCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', elevation: 2, marginBottom: 32 },
  profileAvatarMed: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#E5E5EA' },
  profileNameTxt: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 4 },
  profileEmailTxt: { fontSize: 14, color: C.subText },
  groupLabel: { fontSize: 15, fontWeight: '700', color: C.text, marginBottom: 16, marginLeft: 8 },
  settingsGroup: { backgroundColor: '#FFF', borderRadius: 24, elevation: 1, marginBottom: 24 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  settingsIcon: { marginRight: 16 },
  settingsTxt: { flex: 1, fontSize: 16, color: C.text, fontWeight: '500' },
  settingsDivider: { height: 1, backgroundColor: '#F0F0F0', marginHorizontal: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFF', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 32, paddingBottom: Platform.OS === 'ios' ? 40 : 32 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: C.text },
  inputLabel: { fontSize: 13, fontWeight: '600', color: C.subText, marginBottom: 8, marginTop: 16 },
  textInput: { backgroundColor: '#F8F8F8', borderRadius: 16, paddingHorizontal: 16, height: 56, fontSize: 15, color: C.text, borderWidth: 1, borderColor: '#F0F0F0' },
  saveBtn: { backgroundColor: C.purple, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginTop: 32 },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  googleBtn: { backgroundColor: '#4285F4', height: 56, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', elevation: 4 },
  googleBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
