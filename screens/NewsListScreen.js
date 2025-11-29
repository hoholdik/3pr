import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
  const newsData = [
    {
      id: '1',
      title: 'React Native выпустил новую версию',
      content:
        'Команда React Native анонсировала выпуск новой версии с улучшенной производительностью и новыми API…',
      date: '15 мая 2024',
      author: 'Команда React Native',
    },
    {
      id: '2',
      title: 'Искусственный интеллект в мобильных приложениях',
      content:
        'ИИ продолжает революционизировать мобильную разработку. Новые фреймворки позволяют интегрировать машинное обучение…',
      date: '14 мая 2024',
      author: 'Технологический обозреватель',
    },
    {
      id: '3',
      title: 'Лучшие практики навигации в React Native',
      content:
        'Правильная организация навигации - ключ к успешному мобильному приложению. Рассмотрим лучшие подходы…',
      date: '13 мая 2024',
      author: 'React Native Developer',
    },
    {
      id: '4',
      title: 'Создание кросс-платформенных приложений',
      content:
        'Современные инструменты позволяют создавать приложения для iOS и Android из единой кодовой базы…',
      date: '12 мая 2024',
      author: 'Mobile Architect',
    },
  ];

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() =>
        navigation.navigate('NewsDetail', {
          id: item.id,
          title: item.title,
          content: item.content,
          date: item.date,
          author: item.author,
        })
      }
    >
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <View style={styles.metaInfo}>
          <Text style={styles.newsDate}>{item.date}</Text>
          <Text style={styles.newsAuthor}>{item.author}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Новости</Text>
      </View>
      
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213E',
  },
  header: {
    padding: 16,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
  },
  newsItem: {
    backgroundColor: '#1A1A2E',
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  newsContent: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newsDate: {
    fontSize: 12,
    color: '#B0A8B9',
  },
  newsAuthor: {
    fontSize: 12,
    color: '#8B5FBF',
    fontWeight: '500',
  },
});

export default NewsListScreen;