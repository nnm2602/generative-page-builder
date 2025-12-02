import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import PageRenderer from '../components/PageRenderer';

export default function PageViewScreen({ route }) {
  const { pageId } = route.params;
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPage();
  }, [pageId]);

  async function loadPage() {
    try {
      setLoading(true);
      const pageDoc = await getDoc(doc(db, 'pages', pageId));

      if (!pageDoc.exists()) {
        setError('Page not found');
        setLoading(false);
        return;
      }

      setPageData(pageDoc.data());
      setLoading(false);
    } catch (err) {
      console.error('Failed to load page:', err);
      setError(err.message);
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <LinearGradient colors={['#0a1628', '#1e3a5f']} style={styles.container}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient colors={['#0a1628', '#1e3a5f']} style={styles.container}>
        <SafeAreaView style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0a1628', '#1e3a5f']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          {pageData && <PageRenderer pageData={pageData} />}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#FF6B6B',
    textAlign: 'center',
  },
});
