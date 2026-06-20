import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveData<T>(
  key: string,
  value: T
): Promise<void> {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(value)
    );
  } catch (error) {
    console.error('Save Error:', error);
  }
}

export async function loadData<T>(
  key: string
): Promise<T | null> {
  try {
    const value = await AsyncStorage.getItem(key);

    if (!value) {
      return null;
    }

    return JSON.parse(value) as T;
  } catch (error) {
    console.error('Load Error:', error);
    return null;
  }
}

export async function removeData(
  key: string
): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Remove Error:', error);
  }
}