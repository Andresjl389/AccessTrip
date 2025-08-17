import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import Button from '../components/ui/Button/Button';
import Header from '../components/ui/Header/header';
import Input from '../components/ui/Input/Input';

export default function WebSearch() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');
  const [showWebView, setShowWebView] = useState(false);

  const validateUrl = (inputUrl: string): string => {
    let validUrl = inputUrl.trim();
    
    // Si no tiene protocolo, añadir https://
    if (!validUrl.match(/^https?:\/\//)) {
      validUrl = 'https://' + validUrl;
    }
    
    return validUrl;
  };

  const handleSearch = () => {
    if (!url.trim()) {
      Alert.alert('Error', 'Por favor ingresa una URL válida');
      return;
    }

    const validatedUrl = validateUrl(url);
    setCurrentUrl(validatedUrl);
    setShowWebView(true);
  };

  const handleBack = () => {
    if (showWebView) {
      setShowWebView(false);
      setCurrentUrl('');
    } else {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Buscar Páginas"
        showBackButton
        onBackPress={handleBack}
      />
      
      {!showWebView ? (
        <KeyboardAvoidingView 
          style={styles.formContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.inputContainer}>
            <Input
              placeholder="Ingresa la URL (ej: google.com)"
              value={url}
              onChangeText={setUrl}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              returnKeyType="go"
              onSubmitEditing={handleSearch}
            />
            <Button
              title="Navegar"
              onPress={handleSearch}
              style={styles.button}
            />
          </View>
        </KeyboardAvoidingView>
      ) : (
        <View style={styles.webViewContainer}>
          <WebView
            source={{ uri: currentUrl }}
            startInLoadingState={true}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsBackForwardNavigationGestures={true}
            style={styles.webView}
            onError={(error) => {
              Alert.alert(
                'Error de conexión',
                'No se pudo cargar la página. Verifica la URL e intenta nuevamente.',
                [
                  {
                    text: 'Volver',
                    onPress: () => setShowWebView(false)
                  }
                ]
              );
            }}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  button: {
    marginTop: 15,
  },
  webViewContainer: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
});