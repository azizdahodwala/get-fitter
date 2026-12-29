import { View } from 'react-native';

import { Row, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export function Bullets({ items }: { items: string[] }) {
  return (
    <View style={{ gap: Spacing.two }}>
      {items.map((text) => (
        <Row key={text} gap={Spacing.two} style={{ alignItems: 'flex-start' }}>
          <Text color="accent">•</Text>
          <Text style={{ flex: 1 }}>{text}</Text>
        </Row>
      ))}
    </View>
  );
}
