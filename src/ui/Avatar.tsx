import { Image } from 'react-native';
import { palette } from './theme';

export default function Avatar({ uri, size = 40 }: { uri?: string; size?: number }) {
  return <Image source={{ uri: uri || 'https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg' }} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: palette.card2 }} />;
}
