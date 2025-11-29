import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ProfileScreen = ({ navigation }) => {
  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Мой профиль</Text>
      </View>
      
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="sparkles" size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.userName}>Красавчик Красавчиков</Text>
        <Text style={styles.userEmail}>krasava@mail.ru</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>42</Text>
          <Text style={styles.statLabel}>Прочитано</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>18</Text>
          <Text style={styles.statLabel}>В избранном</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>7</Text>
          <Text style={styles.statLabel}>Дней подряд</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="heart" size={24} color="#8B5FBF" />
          <Text style={styles.menuText}>Любимые темы</Text>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="time" size={24} color="#8B5FBF" />
          <Text style={styles.menuText}>История просмотров</Text>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="trophy" size={24} color="#8B5FBF" />
          <Text style={styles.menuText}>Мои достижения</Text>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="cog" size={24} color="#8B5FBF" />
          <Text style={styles.menuText}>Настройки</Text>
          <Ionicons name="chevron-forward" size={20} color="#8B5FBF" />
        </TouchableOpacity>
      </View>

      {/* Добавляем дополнительный контент для прокрутки */}
      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>Недавняя активность</Text>
        <View style={styles.activityItem}>
          <Ionicons name="newspaper" size={20} color="#8B5FBF" />
          <Text style={styles.activityText}>Прочитано "Новости технологий"</Text>
          <Text style={styles.activityTime}>2 часа назад</Text>
        </View>
        <View style={styles.activityItem}>
          <Ionicons name="bookmark" size={20} color="#8B5FBF" />
          <Text style={styles.activityText}>Добавлено в избранное</Text>
          <Text style={styles.activityTime}>Вчера</Text>
        </View>
        <View style={styles.activityItem}>
          <Ionicons name="star" size={20} color="#8B5FBF" />
          <Text style={styles.activityText}>Получена новая ачивка</Text>
          <Text style={styles.activityTime}>2 дня назад</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Приложение Новости v1.0</Text>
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
    padding: 20,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  profileCard: {
    backgroundColor: '#1A1A2E',
    margin: 20,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#8B5FBF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#8B5FBF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#8B5FBF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
  },
  userEmail: {
    fontSize: 14,
    color: '#B0A8B9',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#8B5FBF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#B0A8B9',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#2D3047',
    marginHorizontal: 10,
  },
  menu: {
    backgroundColor: '#1A1A2E',
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 14,
    fontWeight: '500',
  },
  recentActivity: {
    backgroundColor: '#1A1A2E',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 12,
  },
  activityTime: {
    fontSize: 12,
    color: '#B0A8B9',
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

export default ProfileScreen;