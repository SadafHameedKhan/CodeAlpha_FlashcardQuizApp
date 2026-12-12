import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import StudyScreen from './src/screens/StudyScreen';
import ManageScreen from './src/screens/ManageScreen';
import CardEditorModal from './src/components/CardEditorModal';
import { loadCards, saveCards } from './src/storage';
import { seedCards } from './src/data/seedCards';
import { colors } from './src/theme';

const makeId = () => Date.now().toString() + Math.random().toString(36).slice(2, 7);

export default function App() {
  const [cards, setCards] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('study'); // 'study' | 'manage'
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);

  // Load saved cards once when the app opens.
  useEffect(() => {
    (async () => {
      const saved = await loadCards();
      setCards(saved === null ? seedCards : saved);
      setLoaded(true);
    })();
  }, []);

  // Save every time the cards change (after the first load).
  useEffect(() => {
    if (loaded) saveCards(cards);
  }, [cards, loaded]);

  const openAdd = () => {
    setEditingCard(null);
    setEditorOpen(true);
  };

  const openEdit = (card) => {
    setEditingCard(card);
    setEditorOpen(true);
  };

  const handleSave = ({ question, answer }) => {
    if (editingCard) {
      setCards((prev) => prev.map((c) => (c.id === editingCard.id ? { ...c, question, answer } : c)));
    } else {
      setCards((prev) => [...prev, { id: makeId(), question, answer, status: null }]);
    }
    setEditorOpen(false);
  };

  const handleDelete = (id) => setCards((prev) => prev.filter((c) => c.id !== id));

  const handleSetStatus = (id, status) =>
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  const mastered = cards.filter((c) => c.status === 'known').length;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar style="light" />
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Flashcards</Text>
            <Text style={styles.subtitle}>
              {cards.length} {cards.length === 1 ? 'card' : 'cards'} in your deck
            </Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillNumber}>{mastered}/{cards.length}</Text>
            <Text style={styles.pillLabel}>mastered</Text>
          </View>
        </View>

        <View style={styles.body}>
          {tab === 'study' ? (
            <StudyScreen
              cards={cards}
              onGoManage={() => { setTab('manage'); openAdd(); }}
              onSetStatus={handleSetStatus}
            />
          ) : (
            <ManageScreen cards={cards} onAdd={openAdd} onEdit={openEdit} onDelete={handleDelete} />
          )}
        </View>

        <View style={styles.tabBar}>
          <TabButton label="Study" active={tab === 'study'} onPress={() => setTab('study')} />
          <TabButton label="Manage cards" active={tab === 'manage'} onPress={() => setTab('manage')} />
        </View>

        <CardEditorModal
          visible={editorOpen}
          card={editingCard}
          onSave={handleSave}
          onCancel={() => setEditorOpen(false)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function TabButton({ label, active, onPress }) {
  return (
    <TouchableOpacity style={[styles.tab, active && styles.tabActive]} onPress={onPress} activeOpacity={0.8}>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 34, fontWeight: '900', color: colors.white },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 2 },
  pill: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.green,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
  },
  pillNumber: { color: colors.green, fontSize: 18, fontWeight: '900' },
  pillLabel: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  body: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    padding: 6,
    margin: 14,
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  tab: { flex: 1, paddingVertical: 13, borderRadius: 16, alignItems: 'center' },
  tabActive: { backgroundColor: colors.green },
  tabText: { fontSize: 15, fontWeight: '800', color: colors.muted },
  tabTextActive: { color: colors.navyText },
});
