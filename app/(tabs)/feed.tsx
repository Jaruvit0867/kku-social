// app/(tabs)/feed.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  getStatuses,
  createStatus,
  likeStatus,
  unlikeStatus,
  addComment,
  deleteComment,
  deleteStatus,
  Post,
} from '../../src/api/status';
import { useAuth } from '../../src/providers/AuthProvider';
import { Screen, Header } from '../../src/ui/Screen';
import Card from '../../src/ui/Card';
import Button from '../../src/ui/Button';
import Input from '../../src/ui/Input';
import { palette, spacing, radius } from '../../src/ui/theme';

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

export default function FeedScreen() {
  const { user } = useAuth();
  const [statuses, setStatuses] = useState<Post[]>([]);
  const [newStatus, setNewStatus] = useState('');
  const [posting, setPosting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [commentDraft, setCommentDraft] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const listRef = useRef<FlatList<Post>>(null);

  const load = async () => {
    try {
      setLoading(true);
      const rows = await getStatuses();
      const sorted = rows
        .slice()
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      setStatuses(sorted);
    } catch {
      Alert.alert('โหลดฟีดไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onCreate = async () => {
    const content = newStatus.trim();
    if (!content) return;
    setPosting(true);
    try {
      await createStatus(content);
      setNewStatus('');
      await load();
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    } catch {
      Alert.alert('โพสต์ไม่สำเร็จ');
    } finally {
      setPosting(false);
    }
  };

  const toggleLike = async (p: Post) => {
    try {
      const likedByMe = p.like?.some(
        (x: any) => x?.userId === user?._id || x?._id === user?._id
      );
      if (likedByMe) await unlikeStatus(p._id);
      else await likeStatus(p._id);
      await load();
    } catch {
      Alert.alert('กดไลก์ไม่สำเร็จ');
    }
  };

  const onSubmitComment = async (postId: string) => {
    const text = (commentDraft[postId] || '').trim();
    if (!text) return;
    try {
      await addComment(postId, text);
      setCommentDraft((d) => ({ ...d, [postId]: '' }));
      await load();
    } catch {
      Alert.alert('คอมเมนต์ไม่สำเร็จ');
    }
  };

  const onDeleteComment = (commentId: string, statusId: string) => {
    Alert.alert('ยืนยัน', 'ลบคอมเมนต์นี้หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบ',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteComment(commentId, statusId);
            await load();
          } catch {
            Alert.alert('ลบคอมเมนต์ไม่สำเร็จ');
          }
        },
      },
    ]);
  };

  const onDeletePost = (postId: string) => {
    Alert.alert('ยืนยัน', 'ลบโพสต์นี้หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบ',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteStatus(postId);
            await load();
          } catch {
            Alert.alert('ลบโพสต์ไม่สำเร็จ');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Post }) => {
    const isMyPost = item.createdBy?.email === user?.email; // Simple check, might need ID check if available
    const isOpen = !!expanded[item._id];
    const likedByMe = item.like?.some((x: any) => x?.userId === user?._id || x?._id === user?._id);

    return (
      <Card style={{ marginBottom: spacing(2) }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flexDirection: 'row', gap: spacing(1.5), alignItems: 'center' }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: palette.card2, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="person" size={20} color={palette.sub} />
            </View>
            <View>
              <Text style={{ color: palette.text, fontWeight: '700', fontSize: 16 }}>
                {item.createdBy?.firstname || item.createdBy?.email.split('@')[0]}
              </Text>
              <Text style={{ color: palette.sub, fontSize: 12 }}>
                {timeAgo(item.createdAt)}
              </Text>
            </View>
          </View>
          {isMyPost && (
            <TouchableOpacity onPress={() => onDeletePost(item._id)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="trash-outline" size={20} color={palette.danger} />
            </TouchableOpacity>
          )}
        </View>

        <Text style={{ color: palette.text, marginTop: spacing(1.5), fontSize: 16, lineHeight: 24 }}>
          {item.content}
        </Text>

        <View style={{ height: 1, backgroundColor: palette.card2, marginVertical: spacing(1.5) }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', gap: spacing(2) }}>
            <TouchableOpacity
              onPress={() => toggleLike(item)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
            >
              <Ionicons
                name={likedByMe ? 'heart' : 'heart-outline'}
                size={22}
                color={likedByMe ? '#ef4444' : palette.sub}
              />
              <Text style={{ color: likedByMe ? '#ef4444' : palette.sub, fontSize: 14, fontWeight: '600' }}>
                {item.like?.length ?? 0} ถูกใจ
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setExpanded((e) => ({ ...e, [item._id]: !e[item._id] }))}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
            >
              <Ionicons name="chatbubble-outline" size={20} color={palette.sub} />
              <Text style={{ color: palette.sub, fontSize: 14, fontWeight: '600' }}>
                {item.comment?.length ?? 0} ความคิดเห็น
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {isOpen && (
          <View style={{ marginTop: spacing(2) }}>
            <View style={{ flexDirection: 'row', gap: spacing(1.5) }}>
              <Input
                placeholder="แสดงความคิดเห็น..."
                value={commentDraft[item._id] || ''}
                onChangeText={(t) => setCommentDraft((d) => ({ ...d, [item._id]: t }))}
                style={{ flex: 1, paddingVertical: spacing(1) }}
              />
              <TouchableOpacity
                onPress={() => onSubmitComment(item._id)}
                style={{ backgroundColor: palette.primary, width: 44, height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="send" size={18} color="white" />
              </TouchableOpacity>
            </View>

            {(item.comment || []).map((c) => (
              <View
                key={c._id}
                style={{
                  marginTop: spacing(1.5),
                  backgroundColor: palette.card2,
                  borderRadius: radius.md,
                  padding: spacing(1.5),
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ color: palette.text, fontWeight: '600', fontSize: 13 }}>
                    {c.createdBy?.firstname || c.createdBy?.email.split('@')[0]}
                  </Text>
                  <Text style={{ color: palette.sub, fontSize: 11 }}>{timeAgo(c.createdAt)}</Text>
                </View>
                <Text style={{ color: palette.text, fontSize: 14 }}>{c.content}</Text>
                {c.createdBy?.email === user?.email && (
                  <TouchableOpacity
                    onPress={() => onDeleteComment(c._id, item._id)}
                    style={{ alignSelf: 'flex-end', marginTop: 4 }}
                  >
                    <Text style={{ color: palette.danger, fontSize: 11 }}>ลบ</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}
      </Card>
    );
  };

  return (
    <Screen>
      <Header title="ฟีดสถานะ" back />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {loading ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator color={palette.primary} size="large" />
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={statuses}
            keyExtractor={(i) => i._id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: spacing(4) }}
            ListHeaderComponent={
              <View style={{ marginBottom: spacing(2) }}>
                <Card>
                  <Input
                    value={newStatus}
                    onChangeText={setNewStatus}
                    placeholder="คุณกำลังคิดอะไรอยู่..."
                    multiline
                    style={{ minHeight: 80 }}
                  />
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing(1.5) }}>
                    <Button
                      title="โพสต์"
                      icon={<Ionicons name="megaphone-outline" size={18} color="white" />}
                      onPress={onCreate}
                      loading={posting}
                      style={{ paddingHorizontal: spacing(3), minWidth: 100 }}
                    />
                  </View>
                </Card>
              </View>
            }
          />
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
}
