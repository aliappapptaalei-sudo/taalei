import React from 'react';
import { Text, TextProps } from 'react-native';

type AppTextProps = TextProps & {
  children: React.ReactNode;
};

export default function AppText({
  children,
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontSize: 16,
          textAlign: 'right',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}