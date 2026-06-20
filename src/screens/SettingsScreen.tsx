import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        تنظیمات
      </Text>

      <View style={styles.cardsContainer}>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>
            تنظیمات پس‌زمینه
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>
            تنظیمات فونت
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>
            تنظیمات کلی
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F2E2A',
    padding: 16,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 24,
  },

  cardsContainer: {
    gap: 12,
  },

  card: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  cardText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'right',
  },
});