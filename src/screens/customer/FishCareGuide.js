import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking
} from 'react-native';

const FishCareGuide = ({ navigation }) => {
  const careTopics = [
    {
      id: 1,
      title: 'Betta Fish Care Basics',
      category: 'Beginner',
      content: 'Bettas need warm water (78-80°F), proper filtration, and regular water changes. Feed them high-quality pellets once or twice daily.',
      tips: [
        'Use a tank of at least 5 gallons',
        'Maintain water temperature 78-80°F',
        'Perform 25% water changes weekly',
        'Avoid overfeeding'
      ]
    },
    {
      id: 2,
      title: 'Aquarium Setup Guide',
      category: 'Setup',
      content: 'Choose at least a 5-gallon tank, add a heater and filter, cycle the tank before adding fish, and include hiding spots.',
      tips: [
        'Cycle tank for 2-4 weeks before adding fish',
        'Add live or silk plants for hiding',
        'Use a gentle filter to avoid strong currents',
        'Include a lid to prevent jumping'
      ]
    },
    {
      id: 3,
      title: 'Proper Feeding Guide',
      category: 'Feeding',
      content: 'Feed your betta 2-3 pellets, twice daily. Soak pellets before feeding to prevent bloating. Fast one day per week.',
      tips: [
        'Feed small amounts 2x daily',
        'Soak pellets to prevent bloating',
        'Fast fish one day per week',
        'Remove uneaten food after 5 minutes'
      ]
    },
    {
      id: 4,
      title: 'Water Quality Management',
      category: 'Water Care',
      content: 'Test water parameters weekly. Maintain pH 6.5-7.5, 0 ammonia, 0 nitrites, and <20 ppm nitrates.',
      tips: [
        'Use water conditioner for tap water',
        'Test water parameters weekly',
        'Maintain proper pH levels',
        'Use aquarium salt for minor issues'
      ]
    },
    {
      id: 5,
      title: 'Common Diseases & Solutions',
      category: 'Health',
      content: 'Watch for signs of illness: clamped fins, loss of color, lethargy. Common issues: fin rot, ich, velvet, and swim bladder.',
      tips: [
        'Quarantine new fish for 2 weeks',
        'Treat fin rot with clean water and salt',
        'Use aquarium salt for minor issues',
        'Consult vet for serious conditions'
      ]
    }
  ];

  const openExternalLink = (url) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Fish Care Guide</Text>
        <Text style={styles.subtitle}>Essential tips for healthy fish</Text>
      </View>

      <View style={styles.introCard}>
        <Text style={styles.introTitle}>Welcome to Betta Care!</Text>
        <Text style={styles.introText}>
          Taking care of betta fish is rewarding but requires proper knowledge.
          Follow these guidelines to ensure your fish live long, healthy lives.
        </Text>
      </View>

      {careTopics.map((topic) => (
        <View key={topic.id} style={styles.topicCard}>
          <View style={styles.topicHeader}>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{topic.category}</Text>
            </View>
          </View>
          
          <Text style={styles.topicContent}>{topic.content}</Text>
          
          <Text style={styles.tipsTitle}>Key Tips:</Text>
          {topic.tips.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.resourcesCard}>
        <Text style={styles.resourcesTitle}>Additional Resources</Text>
        
        <TouchableOpacity
          style={styles.resourceLink}
          onPress={() => openExternalLink('https://www.bettacarefishguide.com/')}
        >
          <Text style={styles.resourceText}>📚 Complete Betta Care Guide</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.resourceLink}
          onPress={() => openExternalLink('https://www.aquariumcoop.com/blogs/aquarium/betta-fish-care')}
        >
          <Text style={styles.resourceText}>🐟 Aquarium Co-op Betta Guide</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.resourceLink}
          onPress={() => openExternalLink('https://www.youtube.com/c/AquariumCoOp')}
        >
          <Text style={styles.resourceText}>🎥 Video Tutorials</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.emergencyCard}>
        <Text style={styles.emergencyTitle}>Emergency Help</Text>
        <Text style={styles.emergencyText}>
          If your fish is seriously ill, contact a veterinarian specializing in aquatic animals immediately.
        </Text>
        <Text style={styles.contactText}>Store Support: (02) 8123-4567</Text>
        <Text style={styles.contactText}>Email: support@bettastore.com</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { backgroundColor: 'white', padding: 20, borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#6c757d' },
  introCard: { backgroundColor: '#e8f4fd', margin: 16, padding: 20, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#3498db' },
  introTitle: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 },
  introText: { fontSize: 16, color: '#2c3e50', lineHeight: 22 },
  topicCard: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 16, padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  topicHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  topicTitle: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50', flex: 1 },
  categoryBadge: { backgroundColor: '#27ae60', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginLeft: 12 },
  categoryText: { color: 'white', fontSize: 12, fontWeight: '600' },
  topicContent: { fontSize: 16, color: '#6c757d', lineHeight: 22, marginBottom: 16 },
  tipsTitle: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 },
  tipItem: { flexDirection: 'row', marginBottom: 6 },
  tipBullet: { fontSize: 16, color: '#3498db', marginRight: 8 },
  tipText: { fontSize: 15, color: '#6c757d', flex: 1, lineHeight: 20 },
  resourcesCard: { backgroundColor: 'white', margin: 16, padding: 20, borderRadius: 12, borderTopWidth: 4, borderTopColor: '#9b59b6' },
  resourcesTitle: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50', marginBottom: 16 },
  resourceLink: { backgroundColor: '#f8f9fa', padding: 16, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#e9ecef' },
  resourceText: { fontSize: 16, color: '#3498db', fontWeight: '500' },
  emergencyCard: { backgroundColor: '#fde8e8', margin: 16, padding: 20, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#e74c3c', marginBottom: 30 },
  emergencyTitle: { fontSize: 18, fontWeight: 'bold', color: '#c0392b', marginBottom: 8 },
  emergencyText: { fontSize: 16, color: '#c0392b', lineHeight: 22, marginBottom: 12 },
  contactText: { fontSize: 14, color: '#c0392b', fontWeight: '600', marginBottom: 4 },
});

export default FishCareGuide;