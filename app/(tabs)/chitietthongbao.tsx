import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChiTietThongBaoScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết thông báo</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.iconWrap}>
            <Ionicons name="megaphone" size={32} color="#271BAC" />
          </View>
          <Text style={styles.title}>Đơn xin nghỉ phép đã được duyệt</Text>
          <Text style={styles.time}>2026-01-06 13:23:59</Text>

          <View style={styles.card}>
            <InfoRow label="Loại nghỉ" value="Bù thứ Bảy" />
            <InfoRow label="Thời gian" value="01/01/2026 - 01/01/2026" />
            <InfoRow label="Số ngày" value="1.0 ngày" />
            <InfoRow label="Trạng thái" value="Đã được phê duyệt bởi quản lý" />
          </View>
        </View>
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
  content: { padding: 20, alignItems: 'center' },
  iconWrap: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: '#EEF0FF',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  title: { fontSize: 18, fontWeight: 'bold', color: '#111', textAlign: 'center', marginBottom: 8 },
  time: { fontSize: 13, color: '#8E8E93', marginBottom: 20 },
  card: {
    backgroundColor: '#FFF', borderRadius: 14, padding: 16, width: '100%',
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F7',
  },
  infoLabel: { fontSize: 14, color: '#8E8E93' },
  infoValue: { fontSize: 14, color: '#111', fontWeight: '500', flex: 1, textAlign: 'right' },
});