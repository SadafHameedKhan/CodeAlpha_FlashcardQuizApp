import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@codealpha_flashcards_v1';

// Returns an array of cards, or null if nothing has been saved yet.
export async function loadCards() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (e) {
    return null;
  }
}

export async function saveCards(cards) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(cards));
  } catch (e) {
    // Ignore write errors; the app keeps working in memory.
  }
}
