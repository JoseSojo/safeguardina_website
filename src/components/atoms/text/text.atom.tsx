// src/components/atoms/Text.tsx
import React from 'react';
import type { TextProps } from '../../../type/ui/ui.text';

const Text: React.FC<TextProps> = ({
  children,
  as = 'p',
  className = '',
}) => {
  const Tag = as;
  // const colorClass = color ? `text-${color}` : '';
  // const weightClass = weight ? weight : '';
  // const sizeClass = size ? size : '';

  const classNames = `${className}`;

  return <Tag className={classNames}>{children}</Tag>;
};

export default Text;