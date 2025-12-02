import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { parseJSX } from '../services/jsxParser';

// Import UI components
import Card from './ui/Card';
import Heading from './ui/Heading';
import BodyText from './ui/BodyText';
import Metric from './ui/Metric';
import ListItem from './ui/ListItem';

// Component registry
const COMPONENT_MAP = {
  View,
  ScrollView,
  Text,
  Card,
  Heading,
  BodyText,
  Metric,
  ListItem,
};

/**
 * PageRenderer - Renders AI-generated JSX safely
 * Takes JSX string and renders it as React components
 */
export default function PageRenderer({ pageData }) {
  const { jsxCode } = pageData;

  if (!jsxCode) {
    return (
      <View style={{ padding: 20 }}>
        <Text style={{ color: '#FFFFFF' }}>No content available</Text>
      </View>
    );
  }

  try {
    const componentTree = parseJSX(jsxCode);
    return renderComponent(componentTree);
  } catch (err) {
    console.error('Render error:', err);
    return (
      <View style={{ padding: 20 }}>
        <Text style={{ color: '#FF6B6B' }}>Failed to render page</Text>
        <Text style={{ color: '#FFFFFF', fontSize: 12, marginTop: 8 }}>
          {err.message}
        </Text>
      </View>
    );
  }
}

function renderComponent(node, key = '0') {
  // Text node
  if (typeof node === 'string') {
    return node;
  }

  // Component node
  const Component = COMPONENT_MAP[node.type];

  if (!Component) {
    console.warn(`Unknown component: ${node.type}`);
    return null;
  }

  const children = node.children.map((child, index) =>
    renderComponent(child, `${key}-${index}`)
  );

  return (
    <Component key={key} {...node.props}>
      {children}
    </Component>
  );
}
