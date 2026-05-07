import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const LEAVE_TYPES = ['Nghỉ phép năm', 'Nghỉ bù', 'Nghỉ không lương', 'Bù thứ Bảy', 'Nghỉ ốm'];

export default function DonXinNghiPhepScreen() {
  const router = useRouter();
  const [leaveType, setLeaveType] = useState('');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [multiDay, setMultiDay] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    if (!leaveType) { Alert.alert('Lỗi', 'Vui lòng chọn loại nghỉ phép'); return; }
    if (!startDate) { Alert.alert('Lỗi', 'Vui lòng chọn ngày nghỉ'); return; }
    Alert.alert('Thành công', 'Đã gửi đơn xin nghỉ phép!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Đơn xin nghỉ phép</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          {/* Loại nghỉ phép */}
          <Text style={styles.label}>Loại nghỉ phép <Text style={styles.required}>*</Text></Text>
          <TouchableOpacity style={styles.selectBox} onPress={() => setShowTypeDropdown(!showTypeDropdown)}>
            <Text style={[styles.selectText, leaveType && styles.selectTextFilled]}>{leaveType || 'Chọn loại nghỉ phép'}</Text>
            <Ionicons name="chevron-down" size={18} color="#8E8E93" />
          </TouchableOpacity>
          {showTypeDropdown && (
            <View style={styles.dropdown}>
              {LEAVE_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  style={styles.dropdownItem}
                  onPress={() => { setLeaveType(type); setShowTypeDropdown(false); }}
                >
                  <Text style={[styles.dropdownText, leaveType === type && styles.dropdownTextActive]}>{type}</Text>
                  {leaveType === type && <Ionicons name="checkmark" size={16} color="#271BAC" />}
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Nhiều ngày */}
          <TouchableOpacity style={styles.checkRow} onPress={() => setMultiDay(!multiDay)}>
            <View style={[styles.checkbox, multiDay && styles.checkboxActive]}>
              {multiDay && <Ionicons name="checkmark" size={12} color="#FFF" />}
            </View>
            <Text style={styles.checkLabel}>Nhiều ngày</Text>
          </TouchableOpacity>

          {/* Ngày nghỉ */}
          <Text style={styles.label}>Ngày nghỉ <Text style={styles.required}>*</Text></Text>
          {!multiDay ? (
            <TouchableOpacity style={styles.dateInput} onPress={() => Alert.alert('Chọn ngày')}>
              <Text style={[styles.dateText, !startDate && styles.placeholder]}>{startDate || 'Chọn ngày nghỉ'}</Text>
              <Ionicons name="calendar-outline" size={18} color="#8E8E93" />
            </TouchableOpacity>
          ) : (
            <View style={styles.dateRangeRow}>
              <TouchableOpacity style={[styles.dateInput, { flex: 1, marginRight: 8 }]} onPress={() => Alert.alert('Chọn ngày bắt đầu')}>
                <Text style={[styles.dateText, !startDate && styles.placeholder]}>{startDate || 'Từ ngày'}</Text>
                <Ionicons name="calendar-outline" size={16} color="#8E8E93" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.dateInput, { flex: 1 }]} onPress={() => Alert.alert('Chọn ngày kết thúc')}>
                <Text style={[styles.dateText, !endDate && styles.placeholder]}>{endDate || 'Đến ngày'}</Text>
                <Ionicons name="calendar-outline" size={16} color="#8E8E93" />
              </TouchableOpacity>
            </View>
          )}

          {/* Lý do */}
          <Text style={styles.label}>Lý do nghỉ phép</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Nhập lý do nghỉ phép"
            placeholderTextColor="#C0C0C0"
            value={reason}
            onChangeText={setReason}
            multiline
            textAlignVertical="top"
          />

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>

      <View style={styles.bottomWrap}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Gửi duyệt</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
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
  label: { fontSize: 14, fontWeight: '500', color: '#111', marginBottom: 8, marginTop: 4 },
  required: { color: '#E53935' },
  selectBox: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, marginBottom: 14,
  },
  selectText: { fontSize: 14, color: '#C0C0C0' },
  selectTextFilled: { color: '#111' },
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
  dropdownTextActive: { color: '#271BAC', fontWeight: 'bold' },
  checkRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  checkbox: {
    width: 20, height: 20, borderRadius: 4, borderWidth: 2,
    borderColor: '#C0C0C0', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  checkboxActive: { backgroundColor: '#271BAC', borderColor: '#271BAC' },
  checkLabel: { fontSize: 14, color: '#111' },
  dateInput: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, marginBottom: 14,
  },
  dateText: { fontSize: 14, color: '#111' },
  placeholder: { color: '#C0C0C0' },
  dateRangeRow: { flexDirection: 'row', marginBottom: 14 },
  input: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111', marginBottom: 14,
  },
  textarea: { height: 130, paddingTop: 12 },
  bottomWrap: {
    paddingHorizontal: 16, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: '#E5E5EA', backgroundColor: '#FFF',
  },
  submitBtn: {
    backgroundColor: '#271BAC', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
  },
  submitText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
});