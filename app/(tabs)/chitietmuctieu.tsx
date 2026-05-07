import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChiTietMucTieuScreen() {
  const router = useRouter();
  const [newValue, setNewValue] = useState('');
  const [expanded, setExpanded] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết mục tiêu</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader} onPress={() => setExpanded(!expanded)}>
            <Text style={styles.sectionTitle}>Thông tin chung</Text>
            <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color="#555" />
          </TouchableOpacity>
          {expanded && (
            <View style={styles.sectionContent}>
              <InfoRow label="Tên mục tiêu" value="Mục tiêu 1" />
              <InfoRow label="Thời gian bắt đầu" value="07:00 13/08/2025" />
              <InfoRow label="Loại mục tiêu" value="Số lượng công việc" />
              <InfoRow label="Giá trị mục tiêu" value="100" />
              <InfoRow label="Tiến độ hiện tại" value="80" />
              <InfoRow label="Trạng thái" value="On Track (80%)" />
            </View>
          )}
        </View>

        {/* Cập nhật giá trị */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cập nhật giá trị</Text>
          </View>
          <View style={styles.sectionContent}>
            <Text style={styles.inputLabel}>Giá trị mới</Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập giá trị mới"
              placeholderTextColor="#C0C0C0"
              value={newValue}
              onChangeText={setNewValue}
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={styles.updateBtn}
              onPress={() => {
                if (!newValue) { Alert.alert('Lỗi', 'Vui lòng nhập giá trị'); return; }
                Alert.alert('Thành công', 'Đã cập nhật giá trị mục tiêu!');
                setNewValue('');
              }}
            >
              <Text style={styles.updateBtnText}>Cập nhật</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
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
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  section: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 14, borderRadius: 14,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  sectionContent: { paddingHorizontal: 16, paddingBottom: 16 },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#F2F2F7',
  },
  infoLabel: { fontSize: 13, color: '#8E8E93' },
  infoValue: { fontSize: 13, color: '#111', fontWeight: '500' },
  inputLabel: { fontSize: 14, color: '#111', fontWeight: '500', marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111', marginBottom: 14,
  },
  updateBtn: {
    backgroundColor: '#271BAC', borderRadius: 10, paddingVertical: 13, alignItems: 'center',
  },
  updateBtnText: { fontSize: 14, fontWeight: 'bold', color: '#FFF' },
});