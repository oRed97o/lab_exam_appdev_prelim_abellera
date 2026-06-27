import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';
import ExpenseCard from '../../components/expense-card';
import { Expense, Category, FilterCategory, CATEGORIES } from '../expense';

export default function ExpenseTrackerScreen() {

  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', title: 'Jollibee Lunch', amount: 180, category: 'Food' },
    { id: '2', title: 'Angkas Ride', amount: 95, category: 'Transpo' },
    { id: '3', title: 'Meralco Bill', amount: 1500, category: 'Bills' },
  ]);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [formCategory, setFormCategory] = useState<Category>('Food');

  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredExpenses = useMemo(() => {
    if (activeFilter === 'All') return expenses;
    return expenses.filter((item) => item.category === activeFilter);
  }, [expenses, activeFilter]);

  const total = useMemo(
    () => filteredExpenses.reduce((sum, item) => sum + item.amount, 0),
    [filteredExpenses]
  );

  const handleAddExpense = () => {
    const trimmedTitle = title.trim();
    const parsedAmount = parseFloat(amount);


    if (!trimmedTitle) {
      Alert.alert('Missing item', 'Please enter an expense name.');
      return;
    }
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Invalid amount', 'Please enter an amount greater than 0.');
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      title: trimmedTitle,
      amount: parsedAmount,
      category: formCategory,
    };

    setExpenses((prev) => [newExpense, ...prev]);


    setTitle('');
    setAmount('');
  };

  const handleDelete = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const filterOptions: FilterCategory[] = ['All', ...CATEGORIES];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>My Expense Tracker</Text>
      </View>

      <View style={styles.container}>
        {/* Summary Dashboard */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            TOTAL ({activeFilter.toUpperCase()})
          </Text>
          <Text style={styles.totalValue}>₱{total.toLocaleString()}</Text>
        </View>

        {/* Form Input */}
        <TextInput
          style={styles.input}
          placeholder="Item (Baon, Pamasahe)"
          placeholderTextColor="#9ca3af"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount (₱)"
          placeholderTextColor="#9ca3af"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.sectionLabel}>SELECT CATEGORY:</Text>
        <View style={styles.row}>
          {CATEGORIES.map((cat) => {
            const isActive = formCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryButton, isActive && styles.categoryButtonActive]}
                onPress={() => setFormCategory(cat)}
              >
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleAddExpense}>
          <Text style={styles.submitText}>+ Add Expense</Text>
        </TouchableOpacity>

        {/* Filter Section */}
        <View style={styles.row}>
          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[styles.filterButton, isActive && styles.filterButtonActive]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Lists & Cards */}
        <FlatList
          style={styles.list}
          data={filteredExpenses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ExpenseCard expense={item} onDelete={handleDelete} />
          )}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          onScrollBeginDrag={Keyboard.dismiss}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No expenses logged yet.</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headerBar: {
    backgroundColor: '#1f2937',
    paddingVertical: 18,
    paddingHorizontal: 16,
    paddingTop: 27,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  totalCard: {
    backgroundColor: '#10b981',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  totalLabel: {
    color: '#e6fffa',
    fontSize: 14,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  totalValue: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    fontSize: 15,
    color: '#1f2937',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
    marginBottom: 8,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  categoryText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    backgroundColor: '#1f2937',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
  },
  filterButtonActive: {
    backgroundColor: '#1f2937',
  },
  filterText: {
    color: '#1f2937',
    fontWeight: '600',
    fontSize: 13,
  },
  filterTextActive: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 24,
  },
  list: {
    flex: 1,
  },
  emptyText: {
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 24,
  },
});