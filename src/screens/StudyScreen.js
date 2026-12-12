import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FlashCard from '../components/FlashCard';
import AppButton from '../components/AppButton';
import { colors } from '../theme';

function shuffleIds(cards) {
  const ids = cards.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

export default function StudyScreen({ cards, onGoManage, onSetStatus }) {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [order, setOrder] = useState(null); // null = normal order, array of ids = shuffled

  if (cards.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No flashcards yet</Text>
        <Text style={styles.emptyText}>Add your first card to start studying.</Text>
        <AppButton title="Add a flashcard" onPress={onGoManage} style={{ marginTop: 20, alignSelf: 'stretch' }} />
      </View>
    );
  }

  const deck = order ? order.map((id) => cards.find((c) => c.id === id)).filter(Boolean) : cards;
  const safeIndex = Math.min(index, deck.length - 1);
  const card = deck[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === deck.length - 1;

  const goTo = (i) => {
    setShowAnswer(false);
    setIndex(i);
  };

  const toggleShuffle = () => {
    setOrder(order ? null : shuffleIds(cards));
    goTo(0);
  };

  const mark = (status) => {
    onSetStatus(card.id, status);
    if (!isLast) goTo(safeIndex + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.counter}>
          Card {safeIndex + 1} of {deck.length}
        </Text>
        <Text
          onPress={toggleShuffle}
          style={[styles.shuffle, order && styles.shuffleOn]}
        >
          {order ? 'Shuffle: on' : 'Shuffle: off'}
        </Text>
      </View>

      <View style={styles.segments}>
        {deck.map((c, i) => (
          <View
            key={c.id}
            style={[
              styles.segment,
              c.status === 'known' && styles.segKnown,
              c.status === 'review' && styles.segReview,
              i === safeIndex && styles.segCurrent,
            ]}
          />
        ))}
      </View>

      <View style={styles.cardArea}>
        <FlashCard
          key={card.id}
          question={card.question}
          answer={card.answer}
          flipped={showAnswer}
          onPress={() => setShowAnswer((s) => !s)}
        />
      </View>

      {showAnswer ? (
        <View style={styles.row}>
          <AppButton title="Need review" variant="review" onPress={() => mark('review')} style={styles.flex} />
          <View style={{ width: 12 }} />
          <AppButton title="Got it" onPress={() => mark('known')} style={styles.flex} />
        </View>
      ) : (
        <AppButton title="Show Answer" onPress={() => setShowAnswer(true)} />
      )}

      <View style={[styles.row, { marginTop: 12 }]}>
        <AppButton title="Previous" variant="ghost" onPress={() => goTo(safeIndex - 1)} disabled={isFirst} style={styles.flex} />
        <View style={{ width: 12 }} />
        <AppButton title="Next" variant="ghost" onPress={() => goTo(safeIndex + 1)} disabled={isLast} style={styles.flex} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 4 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  counter: { color: colors.muted, fontSize: 15, fontWeight: '700' },
  shuffle: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '800',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    overflow: 'hidden',
  },
  shuffleOn: { color: colors.navyText, backgroundColor: colors.green, borderColor: colors.green },
  segments: { flexDirection: 'row', gap: 4 },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.border },
  segKnown: { backgroundColor: colors.greenDark },
  segReview: { backgroundColor: colors.amber },
  segCurrent: { backgroundColor: colors.white },
  cardArea: { marginVertical: 22 },
  row: { flexDirection: 'row' },
  flex: { flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  emptyTitle: { fontSize: 24, fontWeight: '800', color: colors.white },
  emptyText: { fontSize: 16, color: colors.muted, marginTop: 8, textAlign: 'center' },
});
