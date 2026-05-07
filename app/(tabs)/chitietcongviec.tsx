import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Switch, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChiTietCongViecScreen() {
  const router = useRouter();
  const [todoList, setTodoList] = useState([
    { id: '1', label: 'Kiểm tra', done: false },
    { id: '2', label: 'Xác nhận', done: true },
  ]);
  const [isImportant, setIsImportant] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [todoExpanded, setTodoExpanded] = useState(true);

  const toggleTodo = (id: string) => {
    setTodoList(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết công việc</Text>
        <TouchableOpacity onPress={() => Alert.alert('Xóa', 'Bạn có chắc muốn xóa?')}>
          <Ionicons name="trash-outline" size={22} color="#E53935" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Thông tin chung */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={() => setExpanded(!expanded)}>
            <Text style={styles.sectionTitle}>Thông tin chung</Text>
            <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color="#555" />
          </TouchableOpacity>

          {expanded && (
            <View style={styles.sectionContent}>
              <InfoRow label="Tiêu đề công việc" value="Yêu cầu phê duyệt [Cấp 3] đề xuất mua hàng - PRQ-IT-202506-00005" />
              <View style={styles.infoRowWrap}>
                <Text style={styles.infoLabel}>Công việc quan trọng</Text>
                <Switch
                  value={isImportant}
                  onValueChange={setIsImportant}
                  trackColor={{ false: '#E0E0E0', true: '#271BAC' }}
                  thumbColor="#FFF"
                />
              </View>
              <InfoRow label="Người thực hiện" value={'baopham\n(bao.pham@gmail.com)'} />
              <InfoRow label="Ngày đến hạn hoàn thành" value="03/06/2025" />
              <InfoRow
                label="Nội dung công việc"
                value={'Người đề xuất: baopham\nNội dung: Đề xuất mua 1 sản phẩm, danh sách chi tiết gồm:\n- 3.0 Kg 1A\nTổng giá trị: 45.000 VND\nNgày thực hiện: 02/06/2025'}
              />
              <View style={styles.infoRowWrap}>
                <Text style={styles.infoLabel}>Hashtag</Text>
                <Text style={[styles.infoValue, { color: '#271BAC' }]}>#muahang</Text>
              </View>
              <View style={styles.infoRowWrap}>
                <Text style={styles.infoLabel}>Giao bởi</Text>
                <Text style={[styles.infoValue, { fontWeight: 'bold' }]}>ĐOÀN THỊ NGỌC ANH</Text>
              </View>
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
              {todoList.map(todo => (
                <TouchableOpacity key={todo.id} style={styles.todoItem} onPress={() => toggleTodo(todo.id)}>
                  <View style={[styles.checkbox, todo.done && styles.checkboxDone]}>
                    {todo.done && <Ionicons name="checkmark" size={14} color="#FFF" />}
                  </View>
                  <Text style={[styles.todoLabel, todo.done && styles.todoLabelDone]}>{todo.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom buttons */}
      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/chinhsuacongviec')}>
          <Ionicons name="pencil" size={16} color="#333" />
          <Text style={styles.editBtnText}> Chỉnh Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.doneBtn} onPress={() => Alert.alert('Hoàn thành', 'Đánh dấu hoàn thành công việc?')}>
          <Ionicons name="checkmark-circle" size={16} color="#FFF" />
          <Text style={styles.doneBtnText}> Hoàn thành</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRowWrap}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 14, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  backBtn: { marginRight: 12 },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: 'bold', color: '#111' },
  section: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 14, borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  sectionContent: { paddingHorizontal: 16, paddingBottom: 16 },
  infoRowWrap: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#F2F2F7',
  },
  infoLabel: { fontSize: 13, color: '#8E8E93', flex: 1, marginRight: 8 },
  infoValue: { fontSize: 13, color: '#111', flex: 2, textAlign: 'right' },
  todoItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#F2F2F7' },
  checkbox: {
    width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: '#C0C0C0',
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  checkboxDone: { backgroundColor: '#271BAC', borderColor: '#271BAC' },
  todoLabel: { fontSize: 14, color: '#111' },
  todoLabelDone: { textDecorationLine: 'line-through', color: '#8E8E93' },
  bottomRow: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E5E5EA',
  },
  editBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingVertical: 14,
  },
  editBtnText: { fontSize: 14, color: '#333', fontWeight: '500' },
  doneBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#2E7D32', borderRadius: 12, paddingVertical: 14,
  },
  doneBtnText: { fontSize: 14, color: '#FFF', fontWeight: 'bold' },
});