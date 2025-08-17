import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button/Button';
import Header from '../../components/ui/Header/header';

interface PersonData {
  name: string;
  lastName: string;
  age: string;
  timestamp: string;
}

export default function MessagesDisplay() {
  const router = useRouter();
  const [personData, setPersonData] = useState<PersonData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await AsyncStorage.getItem('personData');
      if (data) {
        setPersonData(JSON.parse(data));
      } else {
        setPersonData(null);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar la información');
    } finally {
      setLoading(false);
    }
  };

  const clearData = async () => {
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que deseas eliminar la información guardada?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('personData');
              setPersonData(null);
              Alert.alert('Éxito', 'Información eliminada correctamente');
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar la información');
            }
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Recargar datos cuando la pantalla reciba foco
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header 
          title="Ver Información"
          showBackButton
          onBackPress={() => router.back()}
        />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Ver Información"
        showBackButton
        onBackPress={() => router.back()}
      />
      
      <View style={styles.content}>
        {personData ? (
          <View style={styles.dataContainer}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-circle-outline" size={80} color="#003366" />
            </View>

            <Text style={styles.title}>Información Registrada</Text>

            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <View style={styles.labelContainer}>
                  <Ionicons name="person-outline" size={20} color="#003366" />
                  <Text style={styles.label}>Nombre:</Text>
                </View>
                <Text style={styles.value}>{personData.name}</Text>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.labelContainer}>
                  <Ionicons name="people-outline" size={20} color="#003366" />
                  <Text style={styles.label}>Apellido:</Text>
                </View>
                <Text style={styles.value}>{personData.lastName}</Text>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.labelContainer}>
                  <Ionicons name="calendar-outline" size={20} color="#003366" />
                  <Text style={styles.label}>Edad:</Text>
                </View>
                <Text style={styles.value}>{personData.age} años</Text>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.labelContainer}>
                  <Ionicons name="time-outline" size={20} color="#003366" />
                  <Text style={styles.label}>Registrado:</Text>
                </View>
                <Text style={styles.dateValue}>{formatDate(personData.timestamp)}</Text>
              </View>
            </View>

            <View style={styles.buttonsContainer}>
              <Button
                title="Editar Información"
                onPress={() => router.push('/messages/form' as any)}
                style={styles.editButton}
              />
              
              <Button
                title="Eliminar Información"
                onPress={clearData}
                variant="outline"
                style={styles.deleteButton}
              />
            </View>
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-outline" size={80} color="#CCC" />
            <Text style={styles.emptyTitle}>No hay información</Text>
            <Text style={styles.emptyMessage}>
              Aún no has registrado ninguna información personal
            </Text>
            
            <Button
              title="Registrar Información"
              onPress={() => router.push('/messages/form' as any)}
              style={styles.registerButton}
            />
          </View>
        )}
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
    paddingTop: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  dataContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    marginBottom: 30,
  },
  infoRow: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#003366',
    marginLeft: 8,
  },
  value: {
    fontSize: 18,
    color: '#333',
    marginLeft: 28,
  },
  dateValue: {
    fontSize: 14,
    color: '#666',
    marginLeft: 28,
  },
  buttonsContainer: {
    width: '100%',
    gap: 12,
  },
  editButton: {
    backgroundColor: '#003366',
  },
  deleteButton: {
    borderColor: '#E74C3C',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 40,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  registerButton: {
    backgroundColor: '#003366',
    minWidth: 200,
  },
});