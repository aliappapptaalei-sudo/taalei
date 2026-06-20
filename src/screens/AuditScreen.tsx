import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function AuditScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        حسابرسی روزانه
      </Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>
          وضعیت کلی امروز
        </Text>

        <Text style={styles.statusValue}>
          متوسط ➖
        </Text>
      </View>

      <View style={styles.entriesContainer}>
        <Text style={styles.emptyText}>
          هنوز عملی ثبت نشده است.
        </Text>
      </View>

      <TouchableOpacity style={styles.calculateButton}>
        <Text style={styles.calculateButtonText}>
          محاسبه امروز
        </Text>
      </TouchableOpacity>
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
    marginBottom: 20,
  },

  statusCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  statusTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 10,
  },

  statusValue: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  entriesContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  emptyText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },

  calculateButton: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },

  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});