import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const MOCK_TASKS = [
  { id: '1', title: 'Yêu cầu phê duyệt [Cấp 3] đề xuất mua...', code: 'CHT', date: '2026-06-03', by: 'ĐOÀN THỊ NGỌC ANH', important: false, overdue: false },
  { id: '2', title: 'Yêu cầu phê duyệt [Cấp 3] đề xuất mua...', code: 'CHT', date: '2026-05-29', by: 'ĐOÀN THỊ NGỌC ANH', important: false, overdue: true },
  { id: '3', title: 'Yêu cầu phê duyệt [Cấp 3] đề xuất mua...', code: 'CHT', date: '2026-06-03', by: 'ĐOÀN THỊ NGỌC ANH', important: true, overdue: false },
  { id: '4', title: 'Yêu cầu phê duyệt [Cấp 3] đề xuất mua...', code: 'CHT', date: '2026-06-03', by: 'ĐOÀN THỊ NGỌC ANH', important: false, overdue: false },
];

type Filter = 'Chưa hoàn thành' | 'Quá hạn' | 'Quan trọng';

export default function CongViecScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'duocgiao' | 'toigiao'>('duocgiao');
  const [filter, setFilter] = useState<Filter>('Chưa hoàn thành');
  const [search, setSearch] = useState('');

  const filters: Filter[] = ['Chưa hoàn thành', 'Quá hạn', 'Quan trọng'];

  const filtered = MOCK_TASKS.filter(t => {
    if (filter === 'Quá hạn') return t.overdue;
    if (filter === 'Quan trọng') return t.important;
    return true;
  }).filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Danh sách công việc</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/themmoi')}>
          <Text style={styles.addBtnText}>Thêm mới </Text>
          <Ionicons name="add-circle" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tabItem, tab === 'duocgiao' && styles.tabActive]} onPress={() => setTab('duocgiao')}>
          <Text style={[styles.tabText, tab === 'duocgiao' && styles.tabTextActive]}>Công việc được giao</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabItem, tab === 'toigiao' && styles.tabActive]} onPress={() => setTab('toigiao')}>
          <Text style={[styles.tabText, tab === 'toigiao' && styles.tabTextActive]}>Công việc tôi giao</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color="#999" style={{ marginRight: 6 }} />
          <TextInput
            placeholder="Tìm kiếm"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            placeholderTextColor="#999"
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="filter" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Filter chips */}
      <View style={styles.chipRow}>
        {filters.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f === 'Chưa hoàn thành' ? 'Chưa hoàn thành (CHT)' : f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.taskCard}
            onPress={() => router.push({ pathname: '/chitietcongviec', params: { id: item.id } })}
          >
            <View style={styles.taskHeader}>
              <TouchableOpacity>
                <Ionicons name={item.important ? 'star' : 'star-outline'} size={18} color={item.important ? '#FFA000' : '#C0C0C0'} />
              </TouchableOpacity>
              <Text style={styles.taskTitle} numberOfLines={1}>{item.title}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{item.code}</Text>
              </View>
            </View>
            <View style={styles.taskMeta}>
              <Ionicons name="calendar-outline" size={13} color={item.overdue ? '#E53935' : '#8E8E93'} style={{ marginRight: 4 }} />
              <Text style={[styles.taskDate, item.overdue && { color: '#E53935' }]}>{item.date}</Text>
              <Text style={styles.taskBy}> | Giao bởi {item.by}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Không có công việc nào</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, backgroundColor: '#FFF',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  addBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#271BAC', borderRadius: 20, paddingVertical: 7, paddingHorizontal: 12,
  },
  addBtnText: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  tabRow: {
    flexDirection: 'row', backgroundColor: '#FFF',
    borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  tabItem: {
    flex: 1, paddingVertical: 12, alignItems: 'center',
  },
  tabActive: { borderBottomWidth: 2, borderBottomColor: '#271BAC' },
  tabText: { fontSize: 14, color: '#8E8E93' },
  tabTextActive: { color: '#271BAC', fontWeight: 'bold' },
  searchRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#FFF',
  },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F2F2F7', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginRight: 10,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#111' },
  filterBtn: {
    width: 40, height: 40, borderRadius: 8, borderWidth: 1, borderColor: '#E5E5EA',
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF',
  },
  chipRow: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 10, backgroundColor: '#FFF', gap: 8 },
  chip: {
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1, borderColor: '#E5E5EA', backgroundColor: '#FFF',
  },
  chipActive: { backgroundColor: '#271BAC', borderColor: '#271BAC' },
  chipText: { fontSize: 12, color: '#666' },
  chipTextActive: { color: '#FFF', fontWeight: 'bold' },
  taskCard: {
    backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, shadowRadius: 3, elevation: 1,
  },
  taskHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  taskTitle: { flex: 1, fontSize: 14, fontWeight: '500', color: '#111', marginHorizontal: 8 },
  statusBadge: { backgroundColor: '#EEF0FF', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  statusText: { fontSize: 11, color: '#271BAC', fontWeight: 'bold' },
  taskMeta: { flexDirection: 'row', alignItems: 'center', paddingLeft: 26 },
  taskDate: { fontSize: 12, color: '#8E8E93' },
  taskBy: { fontSize: 12, color: '#8E8E93' },
  empty: { textAlign: 'center', color: '#999', paddingTop: 40 },
});