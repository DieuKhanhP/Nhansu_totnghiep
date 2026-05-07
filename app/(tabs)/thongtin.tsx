import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ThongTinScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Đăng xuất', style: 'destructive', onPress: () => router.replace('/') },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Thông tin cá nhân</Text>
      </View>

      {/* Avatar card */}
      <View style={styles.avatarCard}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={48} color="#FFF" />
        </View>
        <Text style={styles.userName}>khanhpham</Text>
        <Text style={styles.userEmail}>khanhpham@gmail.com</Text>
      </View>

      {/* Tài khoản */}
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>Tài khoản</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tên đăng nhập</Text>
          <Text style={styles.infoValue}>khanhpham@gmail.com</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ID</Text>
          <Text style={styles.infoValue}>3</Text>
        </View>
      </View>

      {/* Thông tin ứng dụng */}
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>Thông tin ứng dụng</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phiên bản</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>
      </View>

      {/* Đăng xuất */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Đăng xuất</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  avatarCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 16, borderRadius: 14,
    alignItems: 'center', paddingVertical: 24,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  avatarCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#271BAC',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#271BAC', marginBottom: 4 },
  userEmail: { fontSize: 13, color: '#8E8E93' },
  infoCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 14, borderRadius: 14, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#111', marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  infoLabel: { fontSize: 14, color: '#8E8E93' },
  infoValue: { fontSize: 14, color: '#111' },
  separator: { height: 1, backgroundColor: '#F2F2F7' },
  logoutBtn: {
    marginHorizontal: 16, marginTop: 24, backgroundColor: '#E53935',
    borderRadius: 12, paddingVertical: 16, alignItems: 'center',
  },
  logoutText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
});