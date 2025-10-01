import { Text, TextProps } from 'react-native'
import React, { Children } from 'react'
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { globalStyles } from '@/styles/global-styles';

interface props extends TextProps{
    variante: 'h1' | 'h2' ;
}


const ThemeText = ({children, variante, ...restProps}:props) => {
  return (
      <Text
      style={[{color:'white', fontFamily:'SpaceMono', marginRight:30},
         variante == 'h1' && globalStyles.mainResult, 
         variante == 'h2' && globalStyles.subResult]}
         numberOfLines={1}
         adjustsFontSizeToFit 
         {...restProps}>{children}</Text>
  )
};

export default ThemeText;