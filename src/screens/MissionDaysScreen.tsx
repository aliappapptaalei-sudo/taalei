import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Missions'
>;

const DAYS = [
  { key: 'sat', title: 'شنبه' },
  { key: 'sun', title: 'یکشنبه' },
  { key: 'mon', title: 'دوشنبه' },
  { key: 'tue', title: 'سه‌شنبه' },
  { key: 'wed', title: 'چهارشنبه' },
  { key: 'thu', title: 'پنجشنبه' },
  { key: 'fri', title: 'جمعه' },
];

export default function MissionDaysScreen({
  navigation,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.dateText}>
        انتخاب روز
      </Text>

      <View style={styles.cardsContainer}>
        {DAYS.map(day => (
          <TouchableOpacity
            key={day.key}
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'MissionList',
                {
                  dayKey: day.key,
                  dayTitle: day.title,
                }
              )
            }
          >
            <Text style={styles.cardText}>
              {day.title}
            </Text>
          </TouchableOpacity>
        ))}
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

  dateText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 20,
    marginTop: 20,
    marginBottom: 24,
  },

  cardsContainer: {
    gap: 12,
  },

  card: {
    padding: 20,
    borderRadius: 18,
    backgroundColor:
      'rgba(255,255,255,0.12)',
  },

  cardText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
  },
});