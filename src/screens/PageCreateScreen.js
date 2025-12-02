import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { generatePage, savePage } from '../services/pageApi';

export default function PageCreateScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [generating, setGenerating] = useState(false);

  async function handleGenerate() {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a page title');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a page description');
      return;
    }

    try {
      setGenerating(true);

      // Generate page dynamically
      const result = await generatePage({
        title: title.trim(),
        description: description.trim(),
      });

      // Save to Firebase
      const saved = await savePage(result.pageData);

      Alert.alert('Success', 'Page created successfully!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('PageView', { pageId: saved.pageId }),
        },
      ]);
    } catch (err) {
      console.error('Failed to generate page:', err);
      Alert.alert('Error', 'Failed to generate page. Please try again.');
    } finally {
      setGenerating(false);
    }
  }

  return (
    <LinearGradient colors={['#0a1628', '#1e3a5f']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
            <View style={styles.header}>
              <Ionicons name="sparkles" size={40} color="#FFFFFF" />
              <Text style={styles.headerTitle}>Create Generative Page</Text>
              <Text style={styles.headerSubtitle}>
                Describe what you want and it will be generated for you
              </Text>
            </View>

            <View style={styles.form}>
              <Text style={styles.label}>Page Title</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., My Dashboard"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={title}
                onChangeText={setTitle}
                editable={!generating}
              />

              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe what you want to see on this page..."
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                editable={!generating}
              />

              <TouchableOpacity
                style={[styles.generateButton, generating && styles.generateButtonDisabled]}
                onPress={handleGenerate}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <ActivityIndicator size="small" color="#FFFFFF" />
                    <Text style={styles.generateButtonText}>Generating...</Text>
                  </>
                ) : (
                  <>
                    <Ionicons name="rocket" size={20} color="#FFFFFF" />
                    <Text style={styles.generateButtonText}>Generate Page</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    gap: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textArea: {
    height: 150,
    paddingTop: 16,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#667eea',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
