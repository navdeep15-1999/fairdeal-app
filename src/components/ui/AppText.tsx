import { Text, type TextProps, type TextStyle } from 'react-native';

import { colors, type as typeScale } from '@/theme';

type Variant = keyof typeof typeScale;

type Props = TextProps & {
  variant?: Variant;
  color?: string;
  align?: TextStyle['textAlign'];
  strike?: boolean;
};

export function AppText({ variant = 'body', color = colors.text, align, strike, style, ...rest }: Props) {
  return (
    <Text
      allowFontScaling={false}
      style={[
        typeScale[variant] as TextStyle,
        { color, textAlign: align },
        strike && { textDecorationLine: 'line-through' },
        style,
      ]}
      {...rest}
    />
  );
}
