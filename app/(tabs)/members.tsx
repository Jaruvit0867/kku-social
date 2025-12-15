import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { getMembersByYear, Member } from '../../src/api/classroom';
import axios from 'axios';
import { Screen, Header } from '../../src/ui/Screen';
import Card from '../../src/ui/Card';
import { palette, spacing } from '../../src/ui/theme';
import { Ionicons } from '@expo/vector-icons';

export default function MembersScreen() {
  const year = '2565';
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getMembersByYear(year);
      setMembers(Array.isArray(res) ? res : []);
    } catch (e) {
      if (axios.isAxiosError(e)) setError(e.response?.data?.error || 'โหลดข้อมูลไม่สำเร็จ');
      else setError('โหลดข้อมูลไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <Screen>
      <Header title={`สมาชิกปี ${year}`} back />
      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={palette.primary} size="large" />
          <Text style={{ color: palette.sub, marginTop: 12 }}>กำลังโหลดรายชื่อ...</Text>
        </View>
      ) : (
        <FlatList
          data={members}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.primary} />}
          keyExtractor={(i) => i._id}
          renderItem={({ item }) => (
            <Card style={{ marginBottom: spacing(1.5), flexDirection: 'row', alignItems: 'center', gap: spacing(1.5) }}>
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: palette.card2,
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Ionicons name="person" size={24} color={palette.sub} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: palette.text, fontWeight: '700', fontSize: 16 }}>
                  {item.firstname} {item.lastname}
                </Text>
                <Text style={{ color: palette.sub, fontSize: 13 }}>{item.education?.studentId ?? '-'}</Text>
                {item.education?.major ? (
                  <Text style={{ color: palette.primary, fontSize: 13 }}>{item.education.major}</Text>
                ) : null}
              </View>
            </Card>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: spacing(4), opacity: 0.5 }}>
              <Ionicons name="people-outline" size={64} color={palette.sub} />
              <Text style={{ color: palette.sub, textAlign: 'center', marginTop: spacing(2), fontSize: 16 }}>
                ไม่พบข้อมูลสมาชิกปี {year}
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: spacing(4) }}
        />
      )}
    </Screen>
  );
}
