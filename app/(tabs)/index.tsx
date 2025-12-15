// app/(tabs)/index.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Alert,
  Pressable,
  ActivityIndicator,
  FlatList,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/providers/AuthProvider';
import { Screen, Header } from '../../src/ui/Screen';
import Card from '../../src/ui/Card';
import Button from '../../src/ui/Button';
import Avatar from '../../src/ui/Avatar';
import Input from '../../src/ui/Input';
import { palette, spacing, radius } from '../../src/ui/theme';
import { createStatus, getStatuses, Post } from '../../src/api/status';
import { LinearGradient } from 'expo-linear-gradient';

function ActionTile({
  icon,
  label,
  onPress,
  color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  color: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 120,
        opacity: pressed ? 0.9 : 1,
        borderRadius: radius.lg,
        overflow: 'hidden',
      })}
    >
      <LinearGradient
        colors={[palette.card, palette.card2]} // Subtle gradient for depth
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          flex: 1,
          padding: spacing(2),
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            backgroundColor: `${color}15`, // More transparent
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: `${color}30`,
          }}
        >
          <Ionicons name={icon} size={24} color={color} />
        </View>
        <Text style={{ color: palette.text, fontWeight: '700', fontSize: 16 }}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const timeAgo = (iso: string) => {
  const d = new Date(iso);
  const s = Math.floor((Date.now() - d.getTime()) / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const dd = Math.floor(h / 24);
  if (dd < 7) return `${dd}d`;
  return d.toLocaleDateString('th-TH', { hour: '2-digit', minute: '2-digit' });
};

export default function Home() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const [text, setText] = useState('');
  const [posting, setPosting] = useState(false);
  const [feed, setFeed] = useState<Post[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(true);

  const loadFeed = async () => {
    try {
      setLoadingFeed(true);
      const rows = await getStatuses();
      const sorted = rows
        .slice()
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      setFeed(sorted);
    } catch {
      // quiet
    } finally {
      setLoadingFeed(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const postNow = async () => {
    const content = text.trim();
    if (!content) return;
    try {
      setPosting(true);
      Keyboard.dismiss();
      await createStatus(content);
      setText('');
      await loadFeed();
    } catch (e: any) {
      Alert.alert(e?.response?.data?.error || 'โพสต์ไม่สำเร็จ');
    } finally {
      setPosting(false);
    }
  };

  const renderFeedItem = ({ item }: { item: Post }) => (
    <Card style={{ marginBottom: spacing(1.5) }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing(1.5) }}>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: palette.card2, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="person" size={20} color={palette.sub} />
        </View>

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: palette.text, fontWeight: '700', fontSize: 16 }}>
              {item.createdBy?.firstname
                ? `${item.createdBy.firstname} ${item.createdBy.lastname ?? ''}`
                : item.createdBy?.email?.split('@')[0] ?? 'ไม่ทราบชื่อ'}
            </Text>
            <Text style={{ color: palette.sub, fontSize: 12 }}>{timeAgo(item.createdAt)}</Text>
          </View>

          <Text style={{ color: palette.sub, marginTop: spacing(0.5), fontSize: 15, lineHeight: 22 }}>
            {item.content}
          </Text>
        </View>
      </View>
    </Card>
  );

  const renderHeader = () => (
    <View style={{ gap: spacing(2.5), marginBottom: spacing(1.5) }}>
      {/* App Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing(1) }}>
        <View>
          <Text style={{ color: palette.sub, fontSize: 14 }}>{new Date().toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
          <Text style={{ color: palette.text, fontSize: 28, fontWeight: '800' }}>หน้าแรก</Text>
        </View>
        <Pressable
          onPress={signOut}
          style={{
            padding: spacing(1),
            backgroundColor: palette.card,
            borderRadius: radius.full,
          }}>
          <Ionicons name="log-out-outline" size={24} color={palette.danger} />
        </Pressable>
      </View>

      {/* Quick Actions */}
      <View style={{ flexDirection: 'row', gap: spacing(1.5), width: '100%' }}>
        <ActionTile
          icon="people"
          label="สมาชิก"
          color={palette.primary}
          onPress={() => router.push('/members')}
        />
        <ActionTile
          icon="person-circle"
          label="โปรไฟล์"
          color={palette.success}
          onPress={() => router.push('/profile')}
        />
      </View>

      {/* Composer */}
      <View>
        <Text style={{ color: palette.text, fontWeight: '700', marginBottom: spacing(1), fontSize: 18 }}>โพสต์ความคิดเห็น</Text>
        <View style={{ gap: spacing(1.5) }}>
          <Input
            placeholder="คุณกำลังคิดอะไรอยู่…"
            value={text}
            onChangeText={setText}
            multiline
            style={{
              minHeight: 80,
              backgroundColor: palette.card,
              borderRadius: radius.xl,
              paddingHorizontal: spacing(3), // Add more padding to prevent text hitting the curve
              paddingTop: spacing(2),
            }}
          />
          <View style={{ alignItems: 'flex-end' }}>
            <Button
              title="โพสต์"
              onPress={postNow}
              loading={posting}
              variant="primary"
              style={{ paddingHorizontal: spacing(4), minWidth: 100 }}
              icon={<Ionicons name="send" size={16} color="white" />}
            />
          </View>
        </View>
      </View>

      <View style={{ height: 1, backgroundColor: palette.border, marginVertical: spacing(0.5) }} />

      {/* Feed Title */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: palette.text, fontSize: 18, fontWeight: '800' }}>ฟีดล่าสุด</Text>
        <Pressable
          onPress={() => router.push('/feed')}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
        >
          <Text style={{ color: palette.primary, fontWeight: '600' }}>ดูทั้งหมด</Text>
          <Ionicons name="chevron-forward" size={16} color={palette.primary} />
        </Pressable>
      </View>
    </View>
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Screen>
          <View style={{ flex: 1, maxWidth: 820, width: '100%', alignSelf: 'center' }}>
            {loadingFeed ? (
              <>
                {renderHeader()}
                <View style={{ alignItems: 'center', paddingVertical: spacing(4) }}>
                  <ActivityIndicator color={palette.primary} size="large" />
                </View>
              </>
            ) : (
              <FlatList
                data={feed}
                keyExtractor={(i) => i._id}
                renderItem={renderFeedItem}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={{ paddingBottom: spacing(4) }}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>
        </Screen>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
