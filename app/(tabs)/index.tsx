import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null);
  const [showBanner, setShowBanner] = useState(true);

  const now = new Date();
  const dateStr = `T${now.getDay() || 7} , ${String(now.getDate()).padStart(2, '0')} Tháng ${now.getMonth() + 1} ${now.getFullYear()}`;

  const handleCheckIn = () => {
    const t = new Date();
    setCheckInTime(`${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}`);
  };

  const handleCheckOut = () => {
    if (!checkInTime) { Alert.alert('Chưa Check In'); return; }
    const t = new Date();
    setCheckOutTime(`${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.dateText}>{dateStr}</Text>
          <TouchableOpacity onPress={() => router.push('/thongbao')} style={styles.bellWrap}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        {/* User greeting */}
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={24} color="#FFF" />
          </View>
          <View>
            <Text style={styles.greetText}>Chào buổi sáng,</Text>
            <Text style={styles.userName}>khanhpham</Text>
          </View>
        </View>

        {/* Alert Banner */}
        {showBanner && (
          <View style={styles.banner}>
            <Ionicons name="megaphone" size={16} color="#E53935" />
            <Text style={styles.bannerTitle}> Thông báo</Text>
            <TouchableOpacity style={styles.bannerClose} onPress={() => setShowBanner(false)}>
              <Ionicons name="close" size={16} color="#999" />
            </TouchableOpacity>
            <Text style={styles.bannerText}>Bạn có 1 công việc bị quá hạn , hãy kiểm tra và hoàn thành!</Text>
          </View>
        )}

        {/* Check In / Out Card */}
        <View style={styles.card}>
          <View style={styles.timeRow}>
            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>Giờ bắt đầu</Text>
              <Text style={styles.timeValue}>{checkInTime ?? '--:--:--'}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>Giờ kết thúc</Text>
              <Text style={styles.timeValue}>{checkOutTime ?? '--:--:--'}</Text>
            </View>
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity
              style={[styles.checkBtn, styles.checkInBtn]}
              onPress={handleCheckIn}
            >
              <Text style={styles.checkBtnText}>Check In</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.checkBtn, styles.checkOutBtn]}
              onPress={handleCheckOut}
            >
              <Text style={[styles.checkBtnText, { color: '#333' }]}>Check Out</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.leaveBtn}
            onPress={() => router.push('/donxinnghiphep')}
          >
            <Text style={styles.leaveBtnText}>Đơn xin nghỉ phép</Text>
          </TouchableOpacity>
        </View>

        {/* Hoạt động hôm nay */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hoạt động hôm nay</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Xem lịch sử</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.emptyText}>Không có hoạt động hôm nay</Text>
        </View>

        {/* Địa điểm KH */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Địa điểm KH đến trong ngày (0)</Text>
          <Text style={styles.emptyText}>Chưa có dữ liệu</Text>
        </View>

        {/* Bản đồ */}
        <View style={[styles.card, styles.mapCard]}>
          <Text style={styles.sectionTitle}>Bản đồ khách hàng</Text>
          <TouchableOpacity
            style={styles.mapPlaceholder}
            onPress={() => router.push('/checkinkhachhang')}
          >
            <Ionicons name="map" size={48} color="#271BAC" />
            <Text style={styles.mapText}>Xem bản đồ khách hàng</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4,
  },
  dateText: { fontSize: 13, color: '#666' },
  bellWrap: { position: 'relative' },
  badge: {
    position: 'absolute', top: 0, right: 0,
    width: 8, height: 8, borderRadius: 4, backgroundColor: '#E53935',
  },
  userRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10,
  },
  avatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#271BAC', alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  greetText: { fontSize: 12, color: '#666' },
  userName: { fontSize: 15, fontWeight: 'bold', color: '#111' },
  banner: {
    marginHorizontal: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#FFCDD2', borderRadius: 10,
    backgroundColor: '#FFF5F5', padding: 12, flexWrap: 'wrap', flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bannerTitle: { fontSize: 14, fontWeight: 'bold', color: '#E53935', flex: 1 },
  bannerClose: { paddingLeft: 8 },
  bannerText: { fontSize: 13, color: '#E53935', marginTop: 4, width: '100%' },
  card: {
    backgroundColor: '#FFF', borderRadius: 14,
    marginHorizontal: 16, marginBottom: 14, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2,
  },
  timeRow: { flexDirection: 'row', marginBottom: 16 },
  timeBlock: { flex: 1, alignItems: 'center' },
  timeLabel: { fontSize: 13, color: '#333', marginBottom: 6 },
  timeValue: { fontSize: 16, fontWeight: 'bold', color: '#111', letterSpacing: 1 },
  divider: { width: 1, backgroundColor: '#E0E0E0', marginVertical: 4 },
  btnRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  checkBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 8, alignItems: 'center',
  },
  checkInBtn: { backgroundColor: '#271BAC' },
  checkOutBtn: { backgroundColor: '#E0E0E0' },
  checkBtnText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
  leaveBtn: {
    backgroundColor: '#C62828', borderRadius: 8,
    paddingVertical: 13, alignItems: 'center',
  },
  leaveBtnText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#111' },
  linkText: { fontSize: 13, color: '#271BAC' },
  emptyText: { fontSize: 13, color: '#999', textAlign: 'center', paddingVertical: 10 },
  mapCard: {},
  mapPlaceholder: {
    height: 150, backgroundColor: '#F0F0F7', borderRadius: 10,
    marginTop: 10, alignItems: 'center', justifyContent: 'center',
  },
  mapText: { fontSize: 13, color: '#271BAC', marginTop: 8 },
});