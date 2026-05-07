import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, Switch, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ThemMoiScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [isImportant, setIsImportant] = useState(false);
  const [deadline, setDeadline] = useState('');
  const [content, setContent] = useState('');
  const [hashtag, setHashtag] = useState('');
  const [expanded, setExpanded] = useState(true);
  const [todoExpanded, setTodoExpanded] = useState(true);
  const [todos, setTodos] = useState([{ id: '1', label: '' }]);

  const addTodo = () => setTodos(prev => [...prev, { id: Date.now().toString(), label: '' }]);
  const removeTodo = (id: string) => setTodos(prev => prev.filter(t => t.id !== id));
  const updateTodo = (id: string, label: string) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, label } : t));

  const handleSubmit = () => {
    if (!title.trim()) { Alert.alert('Lỗi', 'Vui lòng nhập tiêu đề công việc'); return; }
    Alert.alert('Thành công', 'Đã tạo công việc mới!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thêm mới công việc</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Thông tin chung */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={() => setExpanded(!expanded)}>
            <Text style={styles.sectionTitle}>Thông tin chung</Text>
            <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color="#555" />
          </TouchableOpacity>

          {expanded && (
            <View style={styles.sectionContent}>
              <Label text="Tiêu đề công việc" required />
              <TextInput
                style={styles.input}
                placeholder="Nhập tiêu đề công việc"
                placeholderTextColor="#C0C0C0"
                value={title}
                onChangeText={setTitle}
              />

              <Label text="Chọn người thực hiện" required />
              <TouchableOpacity style={styles.selectBox} onPress={() => Alert.alert('Chọn người thực hiện')}>
                <Text style={[styles.selectText, assignee && { color: '#111' }]}>{assignee || 'Chọn người thực hiện'}</Text>
                <Ionicons name="chevron-down" size={18} color="#8E8E93" />
              </TouchableOpacity>

              <View style={styles.switchRow}>
                <Switch
                  value={isImportant}
                  onValueChange={setIsImportant}
                  trackColor={{ false: '#E0E0E0', true: '#271BAC' }}
                  thumbColor="#FFF"
                />
                <Text style={styles.switchLabel}>Công việc quan trọng</Text>
              </View>

              <Label text="Đến hạn" required />
              <TouchableOpacity style={styles.input} onPress={() => Alert.alert('Chọn ngày')}>
                <View style={styles.dateRow}>
                  <Text style={[styles.inputText, !deadline && { color: '#C0C0C0' }]}>{deadline || ' '}</Text>
                  <Ionicons name="calendar-outline" size={18} color="#8E8E93" />
                </View>
              </TouchableOpacity>

              <Label text="Nội dung" />
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Nhập nội dung công việc"
                placeholderTextColor="#C0C0C0"
                value={content}
                onChangeText={setContent}
                multiline
                textAlignVertical="top"
              />

              <View style={styles.hashtagHeader}>
                <Label text="Hashtag" />
                <Text style={styles.hashtagHint}>  Sử dụng hashtag #</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Nhập hashtag"
                placeholderTextColor="#C0C0C0"
                value={hashtag}
                onChangeText={setHashtag}
              />
            </View>
          )}
        </View>

        {/* Todo List */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={() => setTodoExpanded(!todoExpanded)}>
            <Text style={styles.sectionTitle}>Todo List</Text>
            <Ionicons name={todoExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#555" />
          </TouchableOpacity>

          {todoExpanded && (
            <View style={styles.sectionContent}>
              {todos.map((todo) => (
                <View key={todo.id} style={styles.todoRow}>
                  <View style={styles.checkbox} />
                  <TextInput
                    style={styles.todoInput}
                    placeholder="Nhập nội dung"
                    placeholderTextColor="#C0C0C0"
                    value={todo.label}
                    onChangeText={(v) => updateTodo(todo.id, v)}
                  />
                  <TouchableOpacity onPress={() => removeTodo(todo.id)}>
                    <Ionicons name="trash-outline" size={20} color="#E53935" />
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity style={styles.addTodoBtn} onPress={addTodo}>
                <Ionicons name="add" size={18} color="#555" />
                <Text style={styles.addTodoText}> Thêm mới</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Xác nhận</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Label({ text, required }: { text: string; required?: boolean }) {
  return (
    <Text style={styles.label}>
      {text}{required && <Text style={{ color: '#E53935' }}> *</Text>}
    </Text>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 14, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  backBtn: { marginRight: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  section: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 14, borderRadius: 14, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  sectionContent: { paddingHorizontal: 16, paddingBottom: 16 },
  label: { fontSize: 14, color: '#111', marginBottom: 6, fontWeight: '500' },
  input: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111',
    backgroundColor: '#FAFAFA', marginBottom: 16,
  },
  inputText: { fontSize: 14, color: '#111', flex: 1 },
  textarea: { height: 100, paddingTop: 12 },
  selectBox: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, backgroundColor: '#FAFAFA', marginBottom: 16,
  },
  selectText: { fontSize: 14, color: '#C0C0C0', flex: 1 },
  switchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  switchLabel: { fontSize: 14, color: '#111', marginLeft: 8 },
  dateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  hashtagHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  hashtagHint: { fontSize: 12, color: '#8E8E93' },
  todoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  checkbox: {
    width: 20, height: 20, borderRadius: 4, borderWidth: 2,
    borderColor: '#C0C0C0', marginRight: 10,
  },
  todoInput: {
    flex: 1, borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
    paddingVertical: 6, fontSize: 14, color: '#111', marginRight: 10,
  },
  addTodoBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F2F2F7', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14, alignSelf: 'flex-start',
  },
  addTodoText: { fontSize: 14, color: '#555' },
  bottomRow: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E5E5EA',
  },
  cancelBtn: {
    flex: 1, borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12,
    paddingVertical: 14, alignItems: 'center',
  },
  cancelText: { fontSize: 14, color: '#333' },
  submitBtn: {
    flex: 1, backgroundColor: '#271BAC', borderRadius: 12, paddingVertical: 14, alignItems: 'center',
  },
  submitText: { fontSize: 14, color: '#FFF', fontWeight: 'bold' },
});