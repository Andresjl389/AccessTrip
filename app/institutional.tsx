import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import Header from '../components/ui/Header/header';

export default function InstitutionalPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Página Institucional"
        showBackButton
        onBackPress={() => router.back()}
      />
      <View style={styles.webViewContainer}>
        <WebView
          source={{ uri: 'https://umb.instructure.com/' }}
          startInLoadingState={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          allowsBackForwardNavigationGestures={true}
          style={styles.webView}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  webViewContainer: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
});