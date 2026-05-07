import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const MOCK_GOALS = [
  { id: '1', title: 'Mục tiêu 1', time: '07:00 13/08/2025', progress: 80, total: 100, type: 'Số lượng công việc', status: 'ontrack' },
  { id: '2', title: 'Mục tiêu 2', time: '07:00 13/08/2025', progress: 0, total: 100, type: '%', status: 'offtrack' },
  { id: '3', title: 'Mục tiêu 3', time: '07:00 13/08/2025', progress: 0, total: 100, type: '%', status: 'new' },
  { id: '4', title: 'Mục tiêu 4', time: '07:00 13/08/2025', progress: 10000000, total: 10000000, type: 'VND', status: 'success' },
  { id: '5', title: 'Mục tiêu 4', time: '07:00 13/08/2025', progress: 10000000, total: 10000000, type: 'VND', status: 'success' },
];

const statusConfig: Record<string, { icon: string; color: string; label: string; iconColor: string }> = {
  ontrack: { icon: 'help-circle', color: '#1976D2', label: 'On Track', iconColor: '#1976D2' },
  offtrack: { icon: 'close-circle', color: '#E53935', label: 'Off Track', iconColor: '#E53935' },
  new: { icon: 'help-circle-outline', color: '#8E8E93', label: 'New', iconColor: '#8E8E93' },
  success: { icon: 'checkmark-circle', color: '#2E7D32', label: 'Sucess', iconColor: '#2E7D32' },
};

export default function TongQuanScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'tuan' | 'thang'>('tuan');
  const [search, setSearch] = useState('');

  const pct = (item: typeof MOCK_GOALS[0]) =>
    item.total > 0 ? Math.round((item.progress / item.total) * 100) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mục tiêu bản thân</Text>
      </View>

      {/* Week / Month toggle */}
      <View style={styles.toggleRow}>
        <TouchableOpacity style={[styles.toggleBtn, tab === 'tuan' && styles.toggleActive]} onPress={() => setTab('tuan')}>
          <Text style={[styles.toggleText, tab === 'tuan' && styles.toggleTextActive]}>Theo tuần</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggleBtn, tab === 'thang' && styles.toggleActive]} onPress={() => setTab('thang')}>
          <Text style={[styles.toggleText, tab === 'thang' && styles.toggleTextActive]}>Theo tháng</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color="#999" style={{ marginRight: 6 }} />
          <TextInput placeholder="Tìm kiếm" value={search} onChangeText={setSearch} style={styles.searchInput} placeholderTextColor="#999" />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="filter" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Date range */}
      <Text style={styles.dateRange}>Từ ngày 11/08/2025 - 17/08/2025</Text>

      <FlatList
        data={MOCK_GOALS.filter(g => g.title.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        renderItem={({ item }) => {
          const conf = statusConfig[item.status];
          return (
            <TouchableOpacity
              style={styles.goalCard}
              onPress={() => router.push({ pathname: '/chitietmuctieu', params: { id: item.id } })}
            >
              <View style={styles.goalTop}>
                <Text style={styles.goalTime}>{item.time}</Text>
                <TouchableOpacity>
                  <Text style={styles.detailLink}>Chi tiết &gt;</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.goalTitle}>{item.title}</Text>
              <Text style={styles.goalProgress}>
                Tiến độ : {item.progress}/{item.total} ( {item.type} )
              </Text>
              <View style={styles.statusRow}>
                <Ionicons name={conf.icon as any} size={16} color={conf.iconColor} />
                <Text style={[styles.statusText, { color: conf.color }]}>
                  {' '}{conf.label} ({pct(item)}%)
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        ListFooterComponent={
          <TouchableOpacity style={styles.newGoalBtn} onPress={() => router.push('/taomuctieu')}>
            <Ionicons name="add-circle-outline" size={18} color="#271BAC" />
            <Text style={styles.newGoalText}> Mục tiêu mới</Text>
          </TouchableOpacity>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  toggleRow: {
    flexDirection: 'row', marginHorizontal: 16, marginVertical: 12,
    backgroundColor: '#E0E0E0', borderRadius: 25, padding: 3,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: 22, alignItems: 'center' },
  toggleActive: { backgroundColor: '#271BAC' },
  toggleText: { fontSize: 14, color: '#666', fontWeight: '500' },
  toggleTextActive: { color: '#FFF', fontWeight: 'bold' },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 8 },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginRight: 10,
    borderWidth: 1, borderColor: '#E5E5EA',
  },
  searchInput: { flex: 1, fontSize: 14, color: '#111' },
  filterBtn: {
    width: 40, height: 40, borderRadius: 8, borderWidth: 1, borderColor: '#E5E5EA',
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF',
  },
  dateRange: { fontSize: 12, color: '#8E8E93', paddingHorizontal: 16, paddingVertical: 6, backgroundColor: '#E8E8F0' },
  goalCard: {
    backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, shadowRadius: 3, elevation: 1,
  },
  goalTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  goalTime: { fontSize: 12, color: '#8E8E93' },
  detailLink: { fontSize: 13, color: '#271BAC' },
  goalTitle: { fontSize: 15, fontWeight: 'bold', color: '#111', marginBottom: 3 },
  goalProgress: { fontSize: 13, color: '#555', marginBottom: 6 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  statusText: { fontSize: 13, fontWeight: '500' },
  newGoalBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#271BAC', borderRadius: 12, paddingVertical: 14,
    borderStyle: 'dashed', marginTop: 4,
  },
  newGoalText: { fontSize: 14, color: '#271BAC', fontWeight: '500' },
});