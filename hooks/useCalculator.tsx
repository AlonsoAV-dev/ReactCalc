import { useEffect, useRef, useState } from "react"


enum operator {
    ADD = "+",
    SUBTRACT = "-",
    MULTIPLY = "*",
    DIVIDE = "/"
}


export const useCalculator = () => {

    const [formula, setFormula] = useState(" 0");
    const [number, setNumber] = useState("0");
    const [prevNumber, setPrevNumber] = useState("0");
    const lastOperation = useRef<operator | undefined>(undefined) ;

    useEffect(() => {
        setFormula(number);
    }, [number]);

    const clean = () => {
        setNumber("0");
        setPrevNumber("0");
        setFormula("0");
        lastOperation.current = undefined;
    }

    const toggleSign = () =>{
        if(number.startsWith('-')){
            setNumber(number.slice(1));
        }else{
            setNumber('-' + number);
        }
    }

    const deleteLast = () => {
        setNumber(number.slice(0, -1) || '0');

    }
    
    const buildOperation = (operador: operator) => {
        
        if(operador === operator.ADD){
            setPrevNumber(number);
            setFormula(formula + '+');
            lastOperation.current = operator.ADD;
            return;
        }
    }

    const calculate = () => {
        const num1 = parseFloat(prevNumber);
        const num2 = parseFloat(number);
        if(isNaN(num1) || isNaN(num2)) return;

        switch(lastOperation.current){
            case operator.ADD:
                setNumber(`${num1 + num2}`);
                break;      
            case operator.SUBTRACT:
                setNumber(`${num1 - num2}`);
                break;
            case operator.MULTIPLY:
                setNumber(`${num1 * num2}`);
                break;
            case operator.DIVIDE:
                if(num2 === 0){
                    setNumber('Error');
                }else{
                    setNumber(`${num1 / num2}`);
                }
                break;
            default:
                break;
        }
    }

    const buildNumber = (numberString: string) => {
        if (number.includes('.') && numberString === '.') {
            return;
        }
        if(number.startsWith('0') || number.startsWith('-0')){
            if(numberString === '.'){
                return setNumber(number + numberString);
            }
            
            if(numberString === '0' && number.includes('.')){
                return setNumber(number + numberString);
            }
            if(numberString.startsWith('0') && !number.includes('.')){
                return;
            }
            if(numberString !== '0' && !number.includes('.')){
                return setNumber(numberString);
            }
        }
        setNumber(number + numberString);
    };

    return{
        formula,
        number,
        prevNumber,
        clean,
        buildNumber,
        toggleSign,
        deleteLast,
        buildOperation,
        calculate,
        operator
    }

}

