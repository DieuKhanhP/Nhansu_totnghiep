import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Đơn xin nghỉ phép đã được duyệt', type: 'Loại nghỉ: Bù thứ Bảy', period: '01/01/2026-01/01/2026', days: '1.0 ngày', note: 'Đã được phê duyệt bởi quản lý.', time: '2026-01-06 13:23:59', unread: true },
  { id: '2', title: 'Đơn xin nghỉ phép đã được duyệt', type: 'Loại nghỉ: Bù thứ Bảy', period: '01/01/2026-01/01/2026', days: '1.0 ngày', note: 'Đã được phê duyệt bởi quản lý.', time: '2026-01-06 13:23:59', unread: true },
  { id: '3', title: 'Đơn xin nghỉ phép đã được duyệt', type: 'Loại nghỉ: Bù thứ Bảy', period: '01/01/2026-01/01/2026', days: '1.0 ngày', note: 'Đã được phê duyệt bởi quản lý.', time: '2026-01-06 13:23:59', unread: true },
  { id: '4', title: 'Đơn xin nghỉ phép đã được duyệt', type: 'Loại nghỉ: Bù thứ Bảy', period: '01/01/2026-01/01/2026', days: '1.0 ngày', note: 'Đã được phê duyệt bởi quản lý.', time: '2026-01-06 13:23:59', unread: false },
];

export default function ThongBaoScreen() {
  const router = useRouter();
  const [banners, setBanners] = useState([
    { id: '1', type: 'overdue', text: 'Bạn có 1 công việc bị quá hạn , hãy kiểm tra và hoàn thành!' },
    { id: '2', type: 'info', text: 'Tuần này bạn có 3 công việc chưa hoàn thành , hãy hoàn thành để đạt mục tiêu đã để ra nhé!' },
  ]);

  const dismissBanner = (id: string) => setBanners(prev => prev.filter(b => b.id !== id));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thông báo</Text>
      </View>

      <FlatList
        data={MOCK_NOTIFICATIONS}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 }}
        ListHeaderComponent={
          <>
            {banners.map(b => (
              <View key={b.id} style={[styles.banner, b.type === 'overdue' ? styles.bannerRed : styles.bannerBlue]}>
                <Ionicons name="megaphone" size={16} color={b.type === 'overdue' ? '#E53935' : '#271BAC'} />
                <Text style={[styles.bannerTitle, { color: b.type === 'overdue' ? '#E53935' : '#271BAC' }]}>
                  {' '}{b.type === 'overdue' ? 'Thông báo quá hạn' : 'Thông báo mới'}
                </Text>
                <TouchableOpacity style={styles.bannerClose} onPress={() => dismissBanner(b.id)}>
                  <Ionicons name="close" size={16} color="#999" />
                </TouchableOpacity>
                <Text style={[styles.bannerText, { color: b.type === 'overdue' ? '#E53935' : '#271BAC' }]}>{b.text}</Text>
              </View>
            ))}
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.notiCard} onPress={() => router.push('/chitietthongbao')}>
            <View style={styles.notiHeader}>
              <View style={styles.notiIcon}>
                <Ionicons name="megaphone" size={20} color="#271BAC" />
              </View>
              <Text style={styles.notiTitle}>{item.title}</Text>
              {item.unread && <View style={styles.unreadDot} />}
            </View>
            <View style={styles.notiBody}>
              <Text style={styles.notiLine}>{item.type}</Text>
              <Text style={styles.notiLine}>Thời gian: {item.period}</Text>
              <Text style={styles.notiLine}>Số ngày: {item.days}</Text>
              <Text style={styles.notiLine}>{item.note}</Text>
            </View>
            <View style={styles.notiFooter}>
              <Text style={styles.notiTime}>{item.time}</Text>
              <TouchableOpacity>
                <Text style={styles.detailLink}>Chi tiết &gt;</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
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
  banner: {
    borderWidth: 1, borderRadius: 10, padding: 12,
    marginBottom: 10, flexWrap: 'wrap', flexDirection: 'row', alignItems: 'flex-start',
  },
  bannerRed: { borderColor: '#FFCDD2', backgroundColor: '#FFF5F5' },
  bannerBlue: { borderColor: '#BBDEFB', backgroundColor: '#F0F4FF' },
  bannerTitle: { fontSize: 14, fontWeight: 'bold', flex: 1 },
  bannerClose: { paddingLeft: 8 },
  bannerText: { fontSize: 13, marginTop: 4, width: '100%' },
  notiCard: {
    backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  notiHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  notiIcon: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#EEF0FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  notiTitle: { flex: 1, fontSize: 14, fontWeight: 'bold', color: '#111' },
  unreadDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#E53935' },
  notiBody: { marginLeft: 46, marginBottom: 8 },
  notiLine: { fontSize: 13, color: '#555', marginBottom: 2 },
  notiFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginLeft: 46 },
  notiTime: { fontSize: 12, color: '#8E8E93' },
  detailLink: { fontSize: 13, color: '#271BAC' },
});