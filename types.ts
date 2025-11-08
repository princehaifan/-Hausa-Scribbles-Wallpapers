
import React from 'react';

export interface Ratio {
  name: string;
  label: string;
  icon: React.ElementType<{ size?: number }>;
  width: number;
  height: number;
}

export interface Wallpaper {
  id: number;
  seed: number;
}
