import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function Heading({ children, level = 1, style }) {
  const fontSize = level === 1 ? 28 : level === 2 ? 24 : 20;

  return (
    <Text style={[styles.heading, { fontSize }, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
});
