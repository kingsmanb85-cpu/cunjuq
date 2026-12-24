import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { splitSecureStorageValue } from './secureStorageChunks';

const META_SUFFIX = '.cunjuq.secure.count';
const PART_SUFFIX = '.cunjuq.secure.part.';

function storedChunkCount(meta: string | null) {
  if (meta === null) return 0;
  if (!/^(0|[1-9]\d*)$/.test(meta)) throw new Error('Secure auth storage metadata is invalid.');
  const count = Number(meta);
  if (count > 100) throw new Error('Secure auth storage item has too many chunks.');
  return count;
}

async function getSecureItem(key: string) {
  const meta = await SecureStore.getItemAsync(`${key}${META_SUFFIX}`);
  if (meta === null) return SecureStore.getItemAsync(key);
  const count = storedChunkCount(meta);
  if (count === 0) return SecureStore.getItemAsync(key);

  const parts = await Promise.all(
    Array.from({ length: count }, (_, index) =>
      SecureStore.getItemAsync(`${key}${PART_SUFFIX}${index}`),
    ),
  );
  if (parts.some((part) => part === null)) throw new Error('Secure auth storage item is incomplete.');
  return parts.join('');
}

async function setSecureItem(key: string, value: string) {
  const previousMeta = await SecureStore.getItemAsync(`${key}${META_SUFFIX}`);
  const previousCount = storedChunkCount(previousMeta);
  const chunks = splitSecureStorageValue(value);
  if (chunks.length > 100) throw new Error('Secure auth storage item has too many chunks.');

  if (chunks.length <= 1) {
    await SecureStore.setItemAsync(key, value);
    await SecureStore.setItemAsync(`${key}${META_SUFFIX}`, '0');
  } else {
    await Promise.all(chunks.map((part, index) =>
      SecureStore.setItemAsync(`${key}${PART_SUFFIX}${index}`, part),
    ));
    await SecureStore.setItemAsync(`${key}${META_SUFFIX}`, String(chunks.length));
    await SecureStore.deleteItemAsync(key);
  }

  for (let index = chunks.length; index < previousCount; index += 1) {
    await SecureStore.deleteItemAsync(`${key}${PART_SUFFIX}${index}`);
  }
}

export const authStorage = {
  async getItem(key: string) {
    if (Platform.OS === 'web') return AsyncStorage.getItem(key);
    const secureValue = await getSecureItem(key);
    if (secureValue !== null) return secureValue;

    const legacyValue = await AsyncStorage.getItem(key);
    if (legacyValue === null) return null;
    await setSecureItem(key, legacyValue);
    await AsyncStorage.removeItem(key);
    return legacyValue;
  },
  async setItem(key: string, value: string) {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(key, value);
      return;
    }
    await setSecureItem(key, value);
    await AsyncStorage.removeItem(key);
  },
  async removeItem(key: string) {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(key);
      return;
    }
    const meta = await SecureStore.getItemAsync(`${key}${META_SUFFIX}`);
    const count = storedChunkCount(meta);
    await Promise.all([
      SecureStore.deleteItemAsync(key),
      SecureStore.deleteItemAsync(`${key}${META_SUFFIX}`),
      ...Array.from({ length: count }, (_, index) =>
        SecureStore.deleteItemAsync(`${key}${PART_SUFFIX}${index}`),
      ),
      AsyncStorage.removeItem(key),
    ]);
  },
};
