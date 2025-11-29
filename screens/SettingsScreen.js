import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#8B5FBF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Настройки</Text>
        <View style={styles.placeholder} />
      </View>

      <Text style={styles.mainTitle}>Настройки приложения</Text>
      <Text style={styles.subtitle}>Персонализируйте ваш опыт</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>УВЕДОМЛЕНИЯ</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#8B5FBF20' }]}>
              <Ionicons name="notifications" size={20} color="#8B5FBF" />
            </View>
            <View>
              <Text style={styles.settingText}>Push-уведомления</Text>
              <Text style={styles.settingDescription}>Получайте новые уведомления</Text>
            </View>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#2D3047', true: '#8B5FBF' }}
            thumbColor={notifications ? '#FFFFFF' : '#B0A8B9'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#4CC9F020' }]}>
              <Ionicons name="mail" size={20} color="#4CC9F0" />
            </View>
            <View>
              <Text style={styles.settingText}>Email-рассылка</Text>
              <Text style={styles.settingDescription}>Еженедельные дайджесты</Text>
            </View>
          </View>
          <Switch
            value={autoPlay}
            onValueChange={setAutoPlay}
            trackColor={{ false: '#2D3047', true: '#8B5FBF' }}
            thumbColor={autoPlay ? '#FFFFFF' : '#B0A8B9'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ВНЕШНИЙ ВИД</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#F7258520' }]}>
              <Ionicons name="moon" size={20} color="#F72585" />
            </View>
            <View>
              <Text style={styles.settingText}>Темная тема</Text>
              <Text style={styles.settingDescription}>Комфорт для глаз</Text>
            </View>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#2D3047', true: '#8B5FBF' }}
            thumbColor={darkMode ? '#FFFFFF' : '#B0A8B9'}
          />
        </View>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#4ADE8020' }]}>
              <Ionicons name="text" size={20} color="#4ADE80" />
            </View>
            <View>
              <Text style={styles.settingText}>Размер текста</Text>
              <Text style={styles.settingDescription}>Средний</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>О ПРИЛОЖЕНИИ</Text>
        
        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#7209B720' }]}>
              <Ionicons name="information" size={20} color="#7209B7" />
            </View>
            <View>
              <Text style={styles.settingText}>Версия приложения</Text>
              <Text style={styles.settingDescription}>Текущая версия 1.0.0</Text>
            </View>
          </View>
          <Text style={styles.version}>1.0.0</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#4361EE20' }]}>
              <Ionicons name="shield-checkmark" size={20} color="#4361EE" />
            </View>
            <View>
              <Text style={styles.settingText}>Политика конфиденциальности</Text>
              <Text style={styles.settingDescription}>Как мы используем данные</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#FF9E0020' }]}>
              <Ionicons name="document-text" size={20} color="#FF9E00" />
            </View>
            <View>
              <Text style={styles.settingText}>Условия использования</Text>
              <Text style={styles.settingDescription}>Правила платформы</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Приложение Новости • 2024</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213E',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#B0A8B9',
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#1A1A2E',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B5FBF',
    marginLeft: 20,
    marginBottom: 8,
    marginTop: 16,
    letterSpacing: 1,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#B0A8B9',
  },
  version: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#B0A8B9',
  },
});

export default SettingsScreen;