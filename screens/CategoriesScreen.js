import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const CategoriesScreen = ({ navigation }) => {
  const categories = [
    { id: '1', name: "Технологии", count: 24, color: "#8B5FBF", icon: "laptop" },
    { id: "2", name: "Наука", count: 18, color: "#4CC9F0", icon: "flask" },
    { id: '3', name: "Искусство", count: 12, color: '#F72585', icon: "brush" },
    { id: '4', name: "Спорт", count: 32, color: '#4ADE80', icon: "basketball" },
    { id: "5", name: "Политика", count: 15, color: "#7209B7", icon: "megaphone" },
    { id: '6', name: "Экономика", count: 21, color: '#4361EE', icon: "trending-up" },
    { id: '7', name: "Здоровье", count: 19, color: '#06D6A0', icon: "medkit" },
    { id: '8', name: "Путешествия", count: 14, color: '#FF9E00', icon: "airplane" },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryItem, { backgroundColor: item.color + '20' }]}
      onPress={() => {
        alert(`Открыть категорию: ${item.name}`);
      }}
    >
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={24} color="#FFFFFF" />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.count} статей</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={item.color} />
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Категории</Text>
        <Text style={styles.subtitle}>Выберите интересующую тему</Text>
      </View>

      <View style={styles.categoriesList}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <View style={styles.featuredSection}>
        <Text style={styles.sectionTitle}>Популярные категории</Text>
        <View style={styles.featuredGrid}>
          <View style={[styles.featuredItem, { backgroundColor: '#8B5FBF' }]}>
            <Ionicons name="trending-up" size={32} color="#FFFFFF" />
            <Text style={styles.featuredText}>Тренды</Text>
          </View>
          <View style={[styles.featuredItem, { backgroundColor: '#4CC9F0' }]}>
            <Ionicons name="time" size={32} color="#FFFFFF" />
            <Text style={styles.featuredText}>Свежее</Text>
          </View>
          <View style={[styles.featuredItem, { backgroundColor: '#F72585' }]}>
            <Ionicons name="star" size={32} color="#FFFFFF" />
            <Text style={styles.featuredText}>Лучшее</Text>
          </View>
          <View style={[styles.featuredItem, { backgroundColor: '#4ADE80' }]}>
            <Ionicons name="bookmark" size={32} color="#FFFFFF" />
            <Text style={styles.featuredText}>Сохранено</Text>
          </View>
        </View>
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
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#B0A8B9',
  },
  categoriesList: {
    marginTop: 20,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginVertical: 6,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: '#B0A8B9',
  },
  featuredSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  featuredGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featuredItem: {
    width: '48%',
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  featuredText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
  },
});

export default CategoriesScreen;