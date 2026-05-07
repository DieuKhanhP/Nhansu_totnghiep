import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, Switch, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CheckInKhachHangScreen() {
  const router = useRouter();
  const [storeName, setStoreName] = useState('');
  const [address] = useState('Da Nang Technology Park , Phường Thuận Phước , Qu...');
  const [extraAddress, setExtraAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [fixedPhone, setFixedPhone] = useState('');
  const [isPotential, setIsPotential] = useState(false);
  const [workerName, setWorkerName] = useState('');
  const [workContent, setWorkContent] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = () => {
    if (!storeName.trim()) { Alert.alert('Lỗi', 'Vui lòng nhập tên cửa hàng'); return; }
    if (!phone.trim()) { Alert.alert('Lỗi', 'Vui lòng nhập số điện thoại khách hàng'); return; }
    Alert.alert('Thành công', 'Check-in thành công!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Khách hàng</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Map placeholder */}
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={36} color="#271BAC" />
          <Text style={styles.mapText}>Bản đồ vị trí hiện tại</Text>
        </View>

        {/* Location info */}
        <View style={styles.locationRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.locationText}>Da Nang Information Technology</Text>
            <Text style={styles.locationText}>Park , Phường Thuận Phước , Quận</Text>
            <Text style={styles.locationText}>Hải Châu , Đà Nẵng , Việt Nam</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.refreshText}>Làm mới</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <Label text="Tên cửa hàng" required />
          <TextInput style={styles.input} placeholder="Nhập tên cửa hàng" placeholderTextColor="#C0C0C0" value={storeName} onChangeText={setStoreName} />

          <Label text="Địa chỉ hiện tại" required />
          <TextInput style={[styles.input, styles.disabledInput]} value={address} editable={false} />

          <Label text="Địa chỉ chi tiết (bổ sung thêm)" />
          <TextInput style={styles.input} placeholder="Nhập địa chỉ bổ sung" placeholderTextColor="#C0C0C0" value={extraAddress} onChangeText={setExtraAddress} />

          <Label text="Số điện thoại khách hàng" required />
          <TextInput style={styles.input} placeholder="Nhập số điện thoại khách hàng" placeholderTextColor="#C0C0C0" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

          <Label text="Số điện thoại cố định" />
          <TextInput style={styles.input} placeholder="Nhập số điện thoại cố định" placeholderTextColor="#C0C0C0" value={fixedPhone} onChangeText={setFixedPhone} keyboardType="phone-pad" />

          <View style={styles.switchRow}>
            <Switch
              value={isPotential}
              onValueChange={setIsPotential}
              trackColor={{ false: '#E0E0E0', true: '#271BAC' }}
              thumbColor="#FFF"
            />
            <Text style={styles.switchLabel}>Khách hàng tiềm năng</Text>
          </View>

          <Label text="Tên người làm việc" required />
          <TextInput style={styles.input} placeholder="Nhập tên người làm việc" placeholderTextColor="#C0C0C0" value={workerName} onChangeText={setWorkerName} />

          <Label text="Nội dung công việc" required />
          <TextInput style={styles.input} placeholder="Nhập nội dung công việc" placeholderTextColor="#C0C0C0" value={workContent} onChangeText={setWorkContent} />

          <Label text="Ghi chú công việc" />
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Nhập ghi chú công việc"
            placeholderTextColor="#C0C0C0"
            value={note}
            onChangeText={setNote}
            multiline
            textAlignVertical="top"
          />

          <Label text="Checkin bằng chụp hình ảnh cửa hàng" required />
          <TouchableOpacity style={styles.cameraBtn} onPress={() => Alert.alert('Mở máy ảnh')}>
            <Ionicons name="camera-outline" size={20} color="#555" />
            <Text style={styles.cameraBtnText}> Mở máy ảnh</Text>
          </TouchableOpacity>

          <View style={{ height: 20 }} />
        </View>
      </ScrollView>

      <View style={styles.bottomWrap}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Xác nhận Check-in</Text>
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
  mapPlaceholder: {
    height: 150, backgroundColor: '#E8F0FE', alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: { fontSize: 13, color: '#271BAC', marginTop: 6 },
  locationRow: {
    flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 16,
    paddingVertical: 12, backgroundColor: '#F7F7F7', borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  locationText: { fontSize: 13, color: '#333' },
  refreshText: { fontSize: 13, color: '#271BAC', marginLeft: 8 },
  form: { padding: 16 },
  label: { fontSize: 14, fontWeight: '500', color: '#111', marginBottom: 6, marginTop: 4 },
  input: {
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111', marginBottom: 14,
  },
  disabledInput: { backgroundColor: '#F7F7F7', color: '#8E8E93' },
  textarea: { height: 100, paddingTop: 12 },
  switchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  switchLabel: { fontSize: 14, color: '#111', marginLeft: 8 },
  cameraBtn: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, alignSelf: 'flex-start', marginBottom: 14,
  },
  cameraBtnText: { fontSize: 14, color: '#555' },
  bottomWrap: {
    paddingHorizontal: 16, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: '#E5E5EA',
  },
  submitBtn: {
    backgroundColor: '#271BAC', borderRadius: 12, paddingVertical: 16, alignItems: 'center',
  },
  submitText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
});