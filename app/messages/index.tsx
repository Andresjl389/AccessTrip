import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/ui/Header/header';

export default function MessagesMenu() {
  const router = useRouter();

  const options = [
    {
      id: '1',
      title: 'Registrar Información',
      description: 'Ingresar datos personales',
      icon: 'person-add-outline' as keyof typeof Ionicons.glyphMap,
      route: '/messages/form',
    },
    {
      id: '2',
      title: 'Ver Información',
      description: 'Mostrar datos registrados',
      icon: 'list-outline' as keyof typeof Ionicons.glyphMap,
      route: '/messages/display',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Mensajes"
        showBackButton
        onBackPress={() => router.back()}
      />
      
      <View style={styles.content}>
        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionItem}
              onPress={() => router.push(option.route as any)}
              activeOpacity={0.7}
            >
              <View style={styles.optionContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name={option.icon} size={32} color="#003366" />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
                <View style={styles.arrowContainer}>
                  <Ionicons name="chevron-forward-outline" size={24} color="#666" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  optionsContainer: {
    flex: 1,
  },
  optionItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
  },
  arrowContainer: {
    marginLeft: 10,
  },
});