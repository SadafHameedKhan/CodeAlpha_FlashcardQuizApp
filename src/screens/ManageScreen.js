import React from 'react';
import { View, Text, FlatList, Alert, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import { colors, radius } from '../theme';

export default function ManageScreen({ cards, onAdd, onEdit, onDelete }) {
  const confirmDelete = (card) => {
    Alert.alert('Delete flashcard?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(card.id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <AppButton title="+ Add flashcard" onPress={onAdd} />

      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 16 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>No flashcards yet. Tap "Add flashcard" to create one.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.titleRow}>
              <Text style={styles.q} numberOfLines={2}>{item.question}</Text>
              {item.status === 'known' ? <Text style={[styles.badge, styles.badgeKnown]}>Mastered</Text> : null}
              {item.status === 'review' ? <Text style={[styles.badge, styles.badgeReview]}>Review</Text> : null}
            </View>
            <Text style={styles.a} numberOfLines={2}>{item.answer}</Text>
            <View style={styles.actions}>
              <AppButton title="Edit" variant="outline" onPress={() => onEdit(item)} style={styles.actionBtn} />
              <View style={{ width: 10 }} />
              <AppButton title="Delete" variant="danger" onPress={() => confirmDelete(item)} style={styles.actionBtn} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 4 },
  item: {
    backgroundColor: colors.surface,
    borderRadius: radius.card - 8,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
  },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  q: { flex: 1, fontSize: 17, fontWeight: '800', color: colors.white, marginRight: 8 },
  a: { fontSize: 15, color: colors.muted, marginTop: 6 },
  badge: { fontSize: 12, fontWeight: '800', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4, overflow: 'hidden' },
  badgeKnown: { color: colors.navyText, backgroundColor: colors.green },
  badgeReview: { color: colors.navyText, backgroundColor: colors.amber },
  actions: { flexDirection: 'row', marginTop: 14 },
  actionBtn: { flex: 1, paddingVertical: 10 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40, fontSize: 16 },
});
