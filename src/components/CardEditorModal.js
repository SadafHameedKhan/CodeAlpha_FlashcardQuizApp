import React, { useEffect, useState } from 'react';
import {
  Modal, View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView, StyleSheet,
} from 'react-native';
import AppButton from './AppButton';
import { colors, radius } from '../theme';

// Used for both adding (card = null) and editing (card = existing card).
export default function CardEditorModal({ visible, card, onSave, onCancel }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      setQuestion(card ? card.question : '');
      setAnswer(card ? card.answer : '');
      setError('');
    }
  }, [visible, card]);

  const handleSave = () => {
    const q = question.trim();
    const a = answer.trim();
    if (!q || !a) {
      setError('Please fill in both the question and the answer.');
      return;
    }
    onSave({ question: q, answer: a });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCancel}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>{card ? 'Edit flashcard' : 'New flashcard'}</Text>

            <Text style={styles.label}>Question</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              value={question}
              onChangeText={setQuestion}
              placeholder="Type the question"
              placeholderTextColor={colors.muted}
              multiline
              selectionColor={colors.green}
            />

            <Text style={styles.label}>Answer</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              value={answer}
              onChangeText={setAnswer}
              placeholder="Type the answer"
              placeholderTextColor={colors.muted}
              multiline
              selectionColor={colors.green}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <View style={styles.row}>
              <AppButton title="Cancel" variant="ghost" onPress={onCancel} style={styles.flex} />
              <View style={{ width: 12 }} />
              <AppButton title="Save card" onPress={handleSave} style={styles.flex} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(3,7,20,0.75)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1.5,
    borderColor: colors.border,
    padding: 22,
    maxHeight: '90%',
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginBottom: 14,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.white, marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '700', color: colors.green, marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.input,
    padding: 14,
    fontSize: 16,
    color: colors.white,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  error: { color: colors.danger, marginTop: 12, fontWeight: '700' },
  row: { flexDirection: 'row', marginTop: 22, marginBottom: 8 },
  flex: { flex: 1 },
});
