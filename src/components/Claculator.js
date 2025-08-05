import React, { useState } from 'react'
import './Calculator.css';
function Claculator (){

  const [input,setInput]=useState('0');
      const [previousInput,setPreviousInput]= useState(null);
      const [operator, setOperator]=  useState(null);
      // const [ setResult]= useState(null);
      const [displayValue, setDisplayValue] = useState('0');

      const handleNumberClick = (num) => {
         let newInput;
        if (input ==='0' && num !=='.'){
          newInput = String(num)         
        }
        else if (num === '.' && input.includes('.')){
          return 
        }
        else{
          newInput = input + String(num)
        }
        setInput(newInput)
         if (operator && previousInput) {
             setDisplayValue(previousInput + ' ' + operator + ' ' + newInput);
         } else {
            setDisplayValue(newInput);
          }
      };

      
      
      const handleOperatorClick = (op) => {
        
        if (input === '0' || input === ''){
          return;
        }
        if (previousInput && operator){
          calculate();
        }
        setOperator(op);
        setPreviousInput(input);
        setInput('0');

         setDisplayValue(input + ' ' + op);
      };
      
      const handleEqualsClick = () => {
        if (previousInput === null || operator === null)
          return;
        calculate();
        setOperator(null);
        setPreviousInput(null);
      };

      const handleBackspace = () =>{
        if (input.length > 1) {
        
        const newInputValue = input.slice(0, -1);
        setInput(newInputValue);
        
        
        if (operator && previousInput) {
            setDisplayValue(previousInput + ' ' + operator + ' ' + newInputValue);
        } else {
            setDisplayValue(newInputValue);
        }
        } else {
        
          setInput('0');
          
          setDisplayValue('0');
      }

      };

      const calculate = () =>{
        const prev = parseFloat(previousInput);
        const current = parseFloat(input);

        if (isNaN(prev) || isNaN(current)) return;

        let calculationResult;
        switch (operator) {
            case '+':
                calculationResult = prev + current;
                break;
            case '-':
                calculationResult = prev - current;
                break;
            case '*':
                calculationResult = prev * current;
                break;
            case '/':
                calculationResult = prev / current;
                break;
            default:
                return;
        }
        
        setInput(String(calculationResult)); 
        setDisplayValue(previousInput + ' ' + operator + ' ' + input + ' = ' + calculationResult); 
    };

    const handleClearClick = () => {
        setInput('0');
        setPreviousInput(null);
        setOperator(null);
        setDisplayValue('0');
    };

      
  return (
    <>
    <header>
      <h1>CalculatorApp</h1>
    </header>
    
    <div className="calculator">
      <div className="display">
        {displayValue}
      </div>
      <div className="buttons">
        {}
        
        <button onClick={() => handleNumberClick(7)}>7</button>
        <button onClick={() => handleNumberClick(8)}>8</button>
        <button onClick={() => handleNumberClick(9)}>9</button>
        <button onClick={() => handleOperatorClick('/')}>'/'</button>

        <button onClick={() => handleNumberClick(4)}>4</button>
        <button onClick={() => handleNumberClick(5)}>5</button>
        <button onClick={() => handleNumberClick(6)}>6</button>
        <button onClick={() => handleOperatorClick('*')}>'*'</button>

        <button onClick={() => handleNumberClick(1)}>1</button>
        <button onClick={() => handleNumberClick(2)}>2</button>
        <button onClick={() => handleNumberClick(3)}>3</button>
        <button onClick={() => handleOperatorClick('-')}>'-'</button>


        <button onClick={() => handleNumberClick(0)}>0</button>
        <button onClick={() => handleNumberClick('.')}>.</button>
        <button className="equal-button" onClick={handleEqualsClick}>=</button>
        <button onClick={() => handleOperatorClick('+')}>'+'</button>
        
        <button onClick={handleBackspace}>DEL</button> 
        
        <button className="clear-button" onClick={handleClearClick}>Clear</button>
        

      </div>
    </div>
    </>
    
  )
}

export default Claculator;