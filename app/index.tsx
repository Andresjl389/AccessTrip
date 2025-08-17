import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navegar automáticamente al menú principal después de 3 segundos
    const timer = setTimeout(() => {
      router.replace('/main-menu' as any);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Logo UMB */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/UMB.png')} // Reemplaza con el logo de UMB
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.programName}>Aplicación Móvil Nativa</Text>
          <Text style={styles.subject}>Desarrollo de Aplicaciones Móviles</Text>
          <Text style={styles.student}>Tu Nombre Completo</Text>
          <Text style={styles.university}>Universidad Manuela Beltrán</Text>
          <Text style={styles.semester}>Semestre X - 2024</Text>
          <Text style={styles.teacher}>Docente: Nombre del Profesor</Text>
        </View>

        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando...</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#003366', // Color institucional UMB
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logoContainer: {
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  programName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  subject: {
    fontSize: 18,
    color: '#E0E0E0',
    textAlign: 'center',
    marginBottom: 10,
  },
  student: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
    marginBottom: 10,
  },
  university: {
    fontSize: 16,
    color: '#FFD700',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 10,
  },
  semester: {
    fontSize: 14,
    color: '#E0E0E0',
    textAlign: 'center',
    marginBottom: 5,
  },
  teacher: {
    fontSize: 14,
    color: '#E0E0E0',
    textAlign: 'center',
  },
  loadingContainer: {
    marginTop: 30,
  },
  loadingText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
  },
});