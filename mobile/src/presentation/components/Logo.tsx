import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import { colors } from '../theme';

const DEFAULT_LOGO_SIZE = 96;

// Símbolo de TrueMatch AI (Figma, nodo 2006:226). Solo sobre bg.brand.
export default function Logo({ size = DEFAULT_LOGO_SIZE }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      <G transform="translate(12.5 12.5)">
        <Path
          d="M26.9572 3.62C20.6532 5.30953 14.9918 8.83036 10.6887 13.7373C6.38568 18.6443 3.63426 24.717 2.78236 31.1876C1.93047 37.6582 3.01635 44.2361 5.90272 50.0896C8.78909 55.9431 13.3463 60.8092 18.9982 64.0728C24.65 67.3364 31.1427 68.8508 37.6552 68.4246C44.1677 67.9984 50.4076 65.6506 55.5859 61.6783C60.7641 57.7059 64.6482 52.2872 66.7471 46.1075C68.8459 39.9277 69.0652 33.2644 67.3772 26.96"
          stroke={colors.text.onBrand}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Path
          d="M35.4972 2.5C41.2901 2.4998 46.981 4.02451 51.9978 6.92087C57.0147 9.81724 61.1807 13.9832 64.0772 19"
          stroke={colors.text.onBrandAccent}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </G>
      <G transform="translate(51.5 23.17)">
        <Path
          d="M1.50037 9.83037L19.8304 1.50037"
          stroke={colors.text.onBrandAccent}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </G>
      <G transform="translate(29.5 29)">
        <Path
          d="M18.5 14C22.366 14 25.5 10.866 25.5 7C25.5 3.13401 22.366 0 18.5 0C14.634 0 11.5 3.13401 11.5 7C11.5 10.866 14.634 14 18.5 14Z"
          fill={colors.text.onBrandAccent}
        />
        <Path
          d="M2.5 33V31C2.5 23.82 9.66 19 18.5 19C27.34 19 34.5 23.82 34.5 31V33"
          stroke={colors.text.onBrand}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
}
