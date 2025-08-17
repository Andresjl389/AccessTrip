import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button/Button';
import Header from '../../components/ui/Header/header';
import Input from '../../components/ui/Input/Input';

interface PersonData {
  name: string;
  lastName: string;
  age: string;
  timestamp: string;
}

export default function MessagesForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert('Error', 'El apellido es requerido');
      return false;
    }
    if (!age.trim()) {
      Alert.alert('Error', 'La edad es requerida');
      return false;
    }
    
    const ageNumber = parseInt(age);
    if (isNaN(ageNumber) || ageNumber < 1 || ageNumber > 150) {
      Alert.alert('Error', 'Ingresa una edad válida (1-150)');
      return false;
    }
    
    return true;
  };

  const saveData = async () => {
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      const personData: PersonData = {
        name: name.trim(),
        lastName: lastName.trim(),
        age: age.trim(),
        timestamp: new Date().toISOString(),
      };

      await AsyncStorage.setItem('personData', JSON.stringify(personData));
      
      Alert.alert(
        'Éxito',
        'La información ha sido guardada correctamente',
        [
          {
            text: 'Ver información',
            onPress: () => router.push('/messages/display' as any)
          },
          {
            text: 'Registrar otro',
            onPress: clearForm
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la información');
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setName('');
    setLastName('');
    setAge('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Registrar Información"
        showBackButton
        onBackPress={() => router.back()}
      />
      
      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            <Text style={styles.title}>Datos Personales</Text>
            <Text style={styles.subtitle}>
              Ingresa la información solicitada
            </Text>

            <View style={styles.inputsContainer}>
              <Input
                label="Nombre"
                placeholder="Ingresa tu nombre"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                returnKeyType="next"
              />

              <Input
                label="Apellido"
                placeholder="Ingresa tu apellido"
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
                returnKeyType="next"
              />

              <Input
                label="Edad"
                placeholder="Ingresa tu edad"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
                returnKeyType="done"
                onSubmitEditing={saveData}
              />
            </View>

            <View style={styles.buttonsContainer}>
              <Button
                title={loading ? "Guardando..." : "Guardar Información"}
                onPress={saveData}
                disabled={loading}
                style={styles.saveButton}
              />
              
              <Button
                title="Limpiar Campos"
                onPress={clearForm}
                variant="outline"
                style={styles.clearButton}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputsContainer: {
    marginBottom: 30,
  },
  buttonsContainer: {
    gap: 12,
  },
  saveButton: {
    backgroundColor: '#003366',
  },
  clearButton: {
    borderColor: '#666',
  },
});