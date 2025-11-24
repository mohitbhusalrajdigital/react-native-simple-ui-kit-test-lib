import React from "react";
import { Text, TextProps } from "react-native";

type Props = TextProps & {
  size?: number;
  color?: string;
};

export const RNText: React.FC<Props> = ({
  children,
  size = 16,
  color = "#000",
  style,
  ...rest
}) => {
  return (
    <Text style={[{ fontSize: size, color }, style]} {...rest}>
      {children}
    </Text>
  );
};
