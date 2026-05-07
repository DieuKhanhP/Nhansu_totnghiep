import { Tabs } from 'expo-router';
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

function CustomTabBar({ state, descriptors, navigation }: any) {
  const router = useRouter();

  const tabs = [
    { name: 'index', label: 'Home', icon: 'home' },
    { name: 'congviec', label: 'Công việc', icon: 'list' },
    { name: 'tongguan', label: 'Tổng quan', icon: 'bar-chart' },
    { name: 'thongtin', label: 'Thông tin', icon: 'person' },
  ];

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const tab = tabs[index];
        if (!tab) return null;

        // Center FAB button
        if (index === 2) {
          return (
            <React.Fragment key="center">
              <TouchableOpacity
                style={styles.tab}
                onPress={() => navigation.navigate(state.routes[index - 1]?.name || 'index')}
              >
                <Ionicons name={tabs[1].icon as any} size={22} color={state.index === 1 ? '#271BAC' : '#8E8E93'} />
                <Text style={[styles.tabLabel, state.index === 1 && styles.tabLabelActive]}>{tabs[1].label}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.fabButton} onPress={() => router.push('/themmoi')}>
                <Ionicons name="add" size={30} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => navigation.navigate(state.routes[index]?.name || 'tongguan')}
              >
                <Ionicons name={tabs[2].icon as any} size={22} color={state.index === 2 ? '#271BAC' : '#8E8E93'} />
                <Text style={[styles.tabLabel, state.index === 2 && styles.tabLabelActive]}>{tabs[2].label}</Text>
              </TouchableOpacity>
            </React.Fragment>
          );
        }
        if (index === 1) return null; // rendered above
        if (index === 3) {
          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              onPress={() => navigation.navigate(route.name)}
            >
              <Ionicons name={tabs[3].icon as any} size={22} color={isFocused ? '#271BAC' : '#8E8E93'} />
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{tabs[3].label}</Text>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={() => navigation.navigate(route.name)}
          >
            <Ionicons name={tab.icon as any} size={22} color={isFocused ? '#271BAC' : '#8E8E93'} />
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="congviec" />
      <Tabs.Screen name="tongguan" />
      <Tabs.Screen name="thongtin" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: 20,
    paddingTop: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    color: '#8E8E93',
    marginTop: 2,
  },
  tabLabelActive: {
    color: '#271BAC',
  },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#271BAC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#271BAC',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
  },
});