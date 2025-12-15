import React from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../../src/providers/AuthProvider';
import { Screen, Header } from '../../src/ui/Screen';
import Card from '../../src/ui/Card';
import Avatar from '../../src/ui/Avatar';
import Button from '../../src/ui/Button';
import { palette, spacing } from '../../src/ui/theme';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  return (
    <Screen>
      <Header title="โปรไฟล์ของฉัน" back />
      <View style={{ gap: spacing(2) }}>
        <Card style={{ alignItems: 'center', paddingVertical: spacing(4) }}>
          <Avatar size={100} uri={user?.image} />
          <View style={{ height: spacing(1.5) }} />
          <Text style={{ color: palette.text, fontSize: 24, fontWeight: '800' }}>
            {(user?.firstname || '') + ' ' + (user?.lastname || '')}
          </Text>
          <Text style={{ color: palette.sub, fontSize: 16 }}>{user?.email}</Text>
        </Card>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing(1), marginBottom: spacing(1.5) }}>
            <Ionicons name="school" size={20} color={palette.primary} />
            <Text style={{ color: palette.text, fontSize: 18, fontWeight: '700' }}>ข้อมูลการศึกษา</Text>
          </View>

          <View style={{ gap: spacing(1) }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: palette.sub }}>สาขา</Text>
              <Text style={{ color: palette.text, fontWeight: '500' }}>{user?.education?.major ?? '-'}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: palette.sub }}>รหัสนักศึกษา</Text>
              <Text style={{ color: palette.text, fontWeight: '500' }}>{user?.education?.studentId ?? '-'}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: palette.sub }}>ปีที่เข้าเรียน</Text>
              <Text style={{ color: palette.text, fontWeight: '500' }}>{user?.education?.enrollmentYear ?? '-'}</Text>
            </View>
          </View>
        </Card>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing(1), marginBottom: spacing(1.5) }}>
            <Ionicons name="shield-checkmark" size={20} color={palette.success} />
            <Text style={{ color: palette.text, fontSize: 18, fontWeight: '700' }}>สถานะผู้ใช้</Text>
          </View>
          <View style={{ gap: spacing(1), marginBottom: spacing(2) }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: palette.sub }}>ประเภท</Text>
              <Text style={{ color: palette.text, fontWeight: '500' }}>{user?.type ?? '-'}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: palette.sub }}>สิทธิ์</Text>
              <Text style={{ color: palette.text, fontWeight: '500' }}>{user?.role ?? '-'}</Text>
            </View>
          </View>

          <Button
            title="ออกจากระบบ"
            variant="danger"
            onPress={signOut}
            icon={<Ionicons name="log-out-outline" size={20} color="white" />}
          />
        </Card>
      </View>
    </Screen>
  );
}
