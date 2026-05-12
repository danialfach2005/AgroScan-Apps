import React, { useEffect, useRef } from 'react';
import { Animated, Text, TextStyle } from 'react-native';

interface Props {
  value: number;
  style?: TextStyle | TextStyle[];
  duration?: number;
  formatFn?: (n: number) => string;
}

export default function AnimatedNumber({
  value,
  style,
  duration = 800,
  formatFn = (n) => n.toLocaleString('id-ID'),
}: Props) {
  const animated = useRef(new Animated.Value(0)).current;
  const textRef = useRef<Text>(null);

  useEffect(() => {
    animated.setValue(0);
    Animated.timing(animated, {
      toValue: value,
      duration,
      useNativeDriver: false,
    }).start();

    const listener = animated.addListener(({ value: v }) => {
      textRef.current?.setNativeProps({ text: formatFn(Math.round(v)) });
    });

    return () => animated.removeListener(listener);
  }, [value]);

  return (
    <Text ref={textRef} style={style}>
      {formatFn(0)}
    </Text>
  );
}
