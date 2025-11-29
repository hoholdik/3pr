import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const NewsDetailScreen = ({ route, navigation }) => {
  const { id, title, content, date, author } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#8B5FBF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Детали новости</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.articleCard}>
          <View style={styles.articleHeader}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.metaInfo}>
              <Text style={styles.date}>{date}</Text>
              <Text style={styles.author}>Автор: {author}</Text>
            </View>
          </View>

          <View style={styles.articleContent}>
            <Text style={styles.contentText}>
              {content || 'Здесь будет подробное содержание новости...'}
            </Text>
            <Text style={styles.contentText}>
              {'\n'}Это пример детального содержания новости. В реальном приложении здесь будет полный текст статьи, изображения, видео и другие медиа-элементы.
            </Text>
          </View>

          <View style={styles.articleFooter}>
            <Text style={styles.id}>ID статьи: {id}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213E',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  articleCard: {
    backgroundColor: '#1A1A2E',
    margin: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    overflow: 'hidden',
  },
  articleHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
    lineHeight: 24,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 14,
    color: '#B0A8B9',
  },
  author: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '500',
  },
  articleContent: {
    padding: 20,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#E2E2E2',
    marginBottom: 12,
  },
  articleFooter: {
    padding: 16,
    backgroundColor: '#16213E',
    borderTopWidth: 1,
    borderTopColor: '#2D3047',
  },
  id: {
    fontSize: 12,
    color: '#B0A8B9',
    textAlign: 'center',
  },
});

export default NewsDetailScreen;