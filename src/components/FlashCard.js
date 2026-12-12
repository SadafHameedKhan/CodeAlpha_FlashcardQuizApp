import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, ScrollView, Pressable, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

// Question on the front (navy), answer on the back (green), with a 3D flip.
// Use key={card.id} so every new card starts on the question side.
export default function FlashCard({ question, answer, flipped, onPress }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: flipped ? 1 : 0,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [flipped, anim]);

  const frontRotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <Animated.View
        style={[styles.face, styles.front, { transform: [{ perspective: 1200 }, { rotateY: frontRotate }] }]}
      >
        <View style={styles.tagFront}>
          <Text style={styles.tagFrontText}>QUESTION</Text>
        </View>
        <ScrollView contentContainerStyle={styles.textBox} showsVerticalScrollIndicator={false}>
          <Text style={styles.questionText}>{question}</Text>
        </ScrollView>
        <Text style={styles.hint}>Tap the card to flip</Text>
      </Animated.View>

      <Animated.View
        style={[styles.face, styles.back, { transform: [{ perspective: 1200 }, { rotateY: backRotate }] }]}
      >
        <View style={styles.tagBack}>
          <Text style={styles.tagBackText}>ANSWER</Text>
        </View>
        <ScrollView contentContainerStyle={styles.textBox} showsVerticalScrollIndicator={false}>
          <Text style={styles.answerText}>{answer}</Text>
        </ScrollView>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { height: 340, width: '100%' },
  face: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.card,
    padding: 22,
    backfaceVisibility: 'hidden',
    elevation: 10,
    shadowColor: colors.green,
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
  },
  front: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  back: { backgroundColor: colors.green },
  tagFront: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface2,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagFrontText: { color: colors.green, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  tagBack: {
    alignSelf: 'flex-start',
    backgroundColor: colors.navyText,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagBackText: { color: colors.green, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  textBox: { flexGrow: 1, justifyContent: 'center', paddingVertical: 10 },
  questionText: { color: colors.white, fontSize: 26, fontWeight: '800', textAlign: 'center', lineHeight: 34 },
  answerText: { color: colors.navyText, fontSize: 24, fontWeight: '700', textAlign: 'center', lineHeight: 32 },
  hint: { color: colors.muted, fontSize: 13, textAlign: 'center' },
});
