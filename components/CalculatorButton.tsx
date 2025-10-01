import { Colors } from '@/constants/Colors'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { Pressable, Text } from 'react-native'
import * as Haptics from 'expo-haptics';


interface Props{
    label: string
    color?: string,
    blackText?: boolean,
    doubleSize?: boolean,
    onPress: () => void
}

const CalculatorButton = ({label, color = Colors.calculadoraColors.darkGray, blackText = false, doubleSize = false, onPress}:Props) => {

  return (
    <Pressable 
    style={ ({pressed}) => [{
        ...globalStyles.button,
         backgroundColor: color,
         margin: 5,
        opacity: pressed ? 0.5 : 1,
        width: doubleSize ? 185 : 80
      }]}
    onPress={() => {
      Haptics.selectionAsync();
      onPress();
    }}
    >
      <Text style={[blackText ? { color: "black"} : { color: "white"}, globalStyles.buttonText]}>{label}</Text>
    </Pressable>
  )
}

export default CalculatorButton