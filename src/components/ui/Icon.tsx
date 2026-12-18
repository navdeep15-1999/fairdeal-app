import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { colors } from '@/theme';

type Props = {
  name: string;
  size?: number;
  color?: string;
  weight?: SymbolViewProps['weight'];
};

/** SF Symbols wrapper: native, crisp, and weight-matched to the system font. */
export function Icon({ name, size = 20, color = colors.text, weight = 'semibold' }: Props) {
  return (
    <SymbolView
      name={name as SymbolViewProps['name']}
      size={size}
      tintColor={color}
      weight={weight}
      style={{ width: size, height: size }}
      resizeMode="scaleAspectFit"
    />
  );
}
