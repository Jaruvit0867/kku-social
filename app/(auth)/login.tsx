import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../../src/providers/AuthProvider';
import { Screen } from '../../src/ui/Screen';
import Button from '../../src/ui/Button';
import Input from '../../src/ui/Input';
import { palette, spacing } from '../../src/ui/theme';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async () => {
    setErr(null);
    if (!email || !password) {
      setErr('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    try {
      setBusy(true);
      await signIn({ email, password });
    } catch (e: any) {
      const msg =
        (axios.isAxiosError(e) && (e.response?.data as any)?.error) ||
        e?.message ||
        'เข้าสู่ระบบไม่สำเร็จ';
      setErr(msg);
      Alert.alert('เข้าสู่ระบบไม่สำเร็จ', msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'center' }}
      >
        <View style={{ gap: spacing(3), maxWidth: 500, width: '100%', alignSelf: 'center' }}>
          <View>
            <View style={{
              width: 64,
              height: 64,
              backgroundColor: palette.primary,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: spacing(2)
            }}>
              <Ionicons name="sparkles" size={32} color="white" />
            </View>
            <Text style={{
              color: 'white',
              fontSize: 32,
              fontWeight: '800',
              letterSpacing: -1,
              marginBottom: spacing(1)
            }}>
              KKU Social
            </Text>
            <Text style={{ color: palette.sub, fontSize: 16 }}>
              ยินดีต้อนรับกลับ, กรุณาลงชื่อเข้าใช้เพื่อดำเนินการต่อ
            </Text>
          </View>

          <View style={{ gap: spacing(2) }}>
            <Input
              placeholder="อีเมล"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              style={{ paddingVertical: spacing(2) }}
            />
            <Input
              placeholder="รหัสผ่าน"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={{ paddingVertical: spacing(2) }}
            />
            {err ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="alert-circle" size={16} color={palette.danger} />
                <Text style={{ color: palette.danger, fontWeight: '500' }}>{err}</Text>
              </View>
            ) : null}

            <Button
              title="เข้าสู่ระบบ"
              onPress={onSubmit}
              loading={busy}
              style={{ marginTop: spacing(1) }}
              icon={<Ionicons name="log-in-outline" size={20} color="white" />}
            />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: spacing(2) }}>
            <Text style={{ color: palette.sub }}>ยังไม่มีบัญชี? </Text>
            <Text style={{ color: palette.primary, fontWeight: '700' }}>ติดต่อผู้ดูแลระบบ</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
