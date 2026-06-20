import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export default function HomeScreen({
  navigation,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          شادی قلب نازنین آقا صاحب الزمان صلوات 🌱
        </Text>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Missions')
            }
          >
            <Text style={styles.buttonText}>
              ماموریت‌ها
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Audit')
            }
          >
            <Text style={styles.buttonText}>
              حسابرسی
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            styles.settingsButton,
          ]}
          onPress={() =>
            navigation.navigate('Settings')
          }
        >
          <Text style={styles.buttonText}>
            تنظیمات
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
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  welcomeText: {
    color: '#FFFFFF',
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 36,
  },

  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },

  button: {
    minWidth: 140,
    paddingVertical: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
  },

  settingsButton: {
    width: 140,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});