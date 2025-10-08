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
    const [result, setResult] = useState("0");
    const lastOperation = useRef<operator | undefined>(undefined) ;


    useEffect(() => {
        const resultado = subResult();
        setPrevNumber(`${resultado}`);
    }, [formula]);


    useEffect(() => {
        if(lastOperation.current === undefined) {
            setFormula(number);
        }else{
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        }
    }, [number]);



    const clean = () => {
        setNumber("0");
        setPrevNumber("0");
        setFormula("0");
        setResult("0");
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
        if(result !== '0'){
            clean();
        }
        setFormula(formula.slice(0, -1) || '0');
        if (formula.length <= 1 ){
            clean();
        }
    }
    
    const buildOperation = (operador: operator) => {
        if(operador === operator.ADD){
            setPrevNumber(number);
            setNumber('');
            lastOperation.current = operator.ADD;
            return;
        }
        if(operador === operator.SUBTRACT){
            setPrevNumber(number);
            setNumber('');
            lastOperation.current = operator.SUBTRACT;
            return;
        }
        if(operador === operator.MULTIPLY){
            setPrevNumber(number);
            setNumber('');
            lastOperation.current = operator.MULTIPLY;
            return;
        }
        if(operador === operator.DIVIDE){
            setPrevNumber(number);
            setNumber('');
            lastOperation.current = operator.DIVIDE;
            return;
        }
    }

    const calculate = () => {
        const resultado = subResult();
        setFormula(`${resultado}`);
        setNumber(`${resultado}`);
        setPrevNumber("0");
        lastOperation.current = undefined;
    }

    const subResult = () =>{
        const num1 = parseFloat(prevNumber);
        const num2 = parseFloat(number);
        
        if (isNaN(num2)) return num1;

        switch(lastOperation.current){
            case operator.ADD:
                const resultado = num1 + num2;
                return resultado; 
            case operator.SUBTRACT:
                return num1 - num2;
            case operator.MULTIPLY:
                return num1 * num2;
            case operator.DIVIDE:
                if(num2 === 0){
                    return 'Error';
                }else{
                    return `${num1 / num2}`;
                }
            default:
                return 0;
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

