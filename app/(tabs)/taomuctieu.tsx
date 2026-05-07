import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const GOAL_TYPES = ['Số lượng công việc', 'Phần trăm (%)', 'Doanh thu (VND)'];

export default function TaoMucTieuScreen() {
  const router = useRouter();
  const [goalName, setGoalName] = useState('');
  const [goalType, setGoalType] = useState('');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [targetValue, setTargetValue] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!goalName.trim()) { Alert.alert('Lỗi', 'Vui lòng nhập tên mục tiêu'); return; }
    if (!goalType) { Alert.alert('Lỗi', 'Vui lòng chọn loại mục tiêu'); return; }
    if (!targetValue) { Alert.alert('Lỗi', 'Vui lòng nhập giá trị mục tiêu'); return; }
    Alert.alert('Thành công', 'Đã tạo mục tiêu mới!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tạo mục tiêu mới</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Label text="Tên mục tiêu" required />
          <TextInput
            style={styles.input}
            placeholder="Nhập tên mục tiêu"
            placeholderTextColor="#C0C0C0"
            value={goalName}
            onChangeText={setGoalName}
          />

          <Label text="Loại mục tiêu" required />
          <TouchableOpacity style={styles.selectBox} onPress={() => setShowTypeDropdown(!showTypeDropdown)}>
            <Text style={[styles.selectText, goalType && { color: '#111' }]}>{goalType || 'Chọn loại mục tiêu'}</Text>
            <Ionicons name="chevron-down" size={18} color="#8E8E93" />
          </TouchableOpacity>
          {showTypeDropdown && (
            <View style={styles.dropdown}>
              {GOAL_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  style={styles.dropdownItem}
                  onPress={() => { setGoalType(type); setShowTypeDropdown(false); }}
                >
                  <Text style={[styles.dropdownText, goalType === type && { color: '#271BAC', fontWeight: 'bold' }]}>{type}</Text>
                  {goalType === type && <Ionicons name="checkmark" size={16} color="#271BAC" />}
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Label text="Giá trị mục tiêu" required />
          <TextInput
            style={styles.input}
            placeholder="Nhập giá trị mục tiêu"
            placeholderTextColor="#C0C0C0"
            value={targetValue}
            onChangeText={setTargetValue}
            keyboardType="numeric"
          />

          <Label text="Ngày bắt đầu" required />
          <TouchableOpacity style={styles.dateInput} onPress={() => Alert.alert('Chọn ngày bắt đầu')}>
            <Text style={[styles.dateText, !startDate && styles.placeholder]}>{startDate || 'Chọn ngày'}</Text>
            <Ionicons name="calendar-outline" size={18} color="#8E8E93" />
          </TouchableOpacity>

          <Label text="Ngày kết thúc" required />
          <TouchableOpacity style={styles.dateInput} onPress={() => Alert.alert('Chọn ngày kết thúc')}>
            <Text style={[styles.dateText, !endDate && styles.placeholder]}>{endDate || 'Chọn ngày'}</Text>
            <Ionicons name="calendar-outline" size={18} color="#8E8E93" />
          </TouchableOpacity>

          <Label text="Mô tả" />
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Nhập mô tả mục tiêu"
            placeholderTextColor="#C0C0C0"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <View style={{ height: 20 }} />
        </View>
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
  safe: { flex: 1, backgroundColor: '#FFF' },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  backBtn: { marginRight: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  content: { padding: 16 },
  label: { fontSize: 14, fontWeight: '500', color: '#111', marginBottom: 6, marginTop: 4 },
  input: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111', marginBottom: 14,
  },
  textarea: { height: 100, paddingTop: 12 },
  selectBox: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, marginBottom: 14,
  },
  selectText: { fontSize: 14, color: '#C0C0C0' },
  dropdown: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    marginTop: -10, marginBottom: 14, backgroundColor: '#FFF',
    shadowColor: '#000', shadowOpacity: 0.08, shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  dropdownItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#F2F2F7',
  },
  dropdownText: { fontSize: 14, color: '#333' },
  dateInput: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, marginBottom: 14,
  },
  dateText: { fontSize: 14, color: '#111' },
  placeholder: { color: '#C0C0C0' },
  bottomRow: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: '#E5E5EA', backgroundColor: '#FFF',
  },
  cancelBtn: {
    flex: 1, borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12,
    paddingVertical: 14, alignItems: 'center',
  },
  cancelText: { fontSize: 14, color: '#333' },
  submitBtn: { flex: 1, backgroundColor: '#271BAC', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  submitText: { fontSize: 14, color: '#FFF', fontWeight: 'bold' },
});