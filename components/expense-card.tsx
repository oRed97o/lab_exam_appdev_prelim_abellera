import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Expense, CATEGORY_EMOJI } from '../app/expense';

interface ExpenseCardProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.emoji}>{CATEGORY_EMOJI[expense.category]}</Text>
        <View>
          <Text style={styles.title}>{expense.title}</Text>
          <Text style={styles.category}>{expense.category}</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>₱{expense.amount.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(expense.id)}
          accessibilityLabel={`Delete ${expense.title}`}
        >
          <Text style={styles.deleteIcon}>❌</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


export default React.memo(ExpenseCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
  },
  emoji: {
    fontSize: 24,
  },
  title: {
    color: '#1f2937',
    fontSize: 16,
    fontWeight: '700',
  },
  category: {
    color: '#9ca3af',
    fontSize: 13,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  amount: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 16,
  },
});
