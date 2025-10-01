import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/Colors'
import { useCalculator } from '@/hooks/useCalculator'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const CalculatorApp = () => {
  const {
    formula,
    buildNumber,
    prevNumber,
    clean,
    toggleSign,
    deleteLast,
    buildOperation,
    calculate,
    number, 
    operator
  } = useCalculator();



  return (
    <View style={globalStyles.CalculatorContainer}>

      {/* resultados */}
      <View style={{margin:15}}>
        <ThemeText variante='h1'>{formula }</ThemeText>
        
        {formula == prevNumber?(
          <ThemeText variante='h2'> </ThemeText>
        ):
        (
          <ThemeText variante='h2'>{prevNumber}</ThemeText>
        )}
      </View>
      {/* botones */}
      <View style={[globalStyles.row]}>
        <CalculatorButton 
        onPress={() => {clean()}} 
        label="C"
        blackText={true} 
        color={Colors.calculadoraColors.secondary}/>
        <CalculatorButton onPress={() => {toggleSign()}} label="+/-" blackText={true} color={Colors.calculadoraColors.secondary}/>
        <CalculatorButton onPress={() => {deleteLast()}} label="⌫" blackText={true} color={Colors.calculadoraColors.secondary}/>
        <CalculatorButton onPress={() => {}} label="÷" color={Colors.calculadoraColors.orange}/>
        <CalculatorButton onPress={() => buildNumber('7')} label="7" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('8')} label="8" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('9')} label="9" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('x')} label="x" color={Colors.calculadoraColors.orange}/>
        <CalculatorButton onPress={() => buildNumber('4')} label="4" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('5')} label="5" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('6')} label="6" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildOperation(operator.ADD)} label="+" color={Colors.calculadoraColors.orange}/>
        <CalculatorButton onPress={() => buildNumber('1')} label="1" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('2')} label="2" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('3')} label="3" color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('-')} label="-" color={Colors.calculadoraColors.orange}/>
        <CalculatorButton onPress={() => buildNumber('0')} label="0" doubleSize={true} color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => buildNumber('.')} label="." color={Colors.calculadoraColors.primary}/>
        <CalculatorButton onPress={() => calculate()} label="=" color={Colors.calculadoraColors.orange}/>          
      </View>

    </View>
  )
}

export default CalculatorApp