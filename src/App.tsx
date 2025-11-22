import './App.css'
import { useEffect, useState } from "react";
import { Counter } from "./components/Counter/Counter";
import { CounterValue } from "./components/CounterValue/CounterValue";
import { Button } from "./components/Button/Button";
import { InputNumber } from "./components/inputNumber/InputNumber";
import { CounterSettings } from "./components/CounterSettings/CounterSettings";

function App() {
  const [maxValue, setMaxValue] = useState<number>(5);
  const [startValue, setStartValue] = useState<number>(0);
  const [counter, setCounter] = useState<number>(startValue);
  const [isSet, setIsSet] = useState(true);

  const storageKey = "counter1";

  useEffect(() => {
    const storedMax = localStorage.getItem(storageKey + "_max");
    const storedStart = localStorage.getItem(storageKey + "_start");
    const storedCounter = localStorage.getItem(storageKey + "_counter");

    if (storedMax && storedStart && storedCounter) {
      setMaxValue(JSON.parse(storedMax));
      setStartValue(JSON.parse(storedStart));
      setCounter(JSON.parse(storedCounter));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey + "_max", JSON.stringify(maxValue));
    localStorage.setItem(storageKey + "_start", JSON.stringify(startValue));
    localStorage.setItem(storageKey + "_counter", JSON.stringify(counter));
  }, [maxValue, startValue, counter]);

  const isDataInvalid = startValue < 0 || maxValue <= startValue;

  const handleSetValue = () => {
    setCounter(startValue);
    setIsSet(true);
  };

  const handleMaxValueChange = (value: number) => {
    setMaxValue(value);
    setIsSet(false);
  };

  const handleStartValueChange = (value: number) => {
    setStartValue(value);
    setIsSet(false);
  };

  const counterIncrement = () => {
    if (counter < maxValue) setCounter(counter + 1);
  }

  const counterReset = () => setCounter(startValue);

  return (
    <div className="app">
      <Counter>
        <div className="screen">
          <InputNumber
            label="max value:"
            value={maxValue}
            onChange={handleMaxValueChange}
            isError={isDataInvalid}
          />
          <InputNumber
            label="start value:"
            value={startValue}
            onChange={handleStartValueChange}
            isError={isDataInvalid}
          />
        </div>
        <div className="buttons">
          <Button
            title="set"
            disabled={isDataInvalid || isSet}
            onClickHandler={handleSetValue}
          />
        </div>
      </Counter>

      <Counter>
        <div className="screen">
          <CounterValue
            className={isDataInvalid ? "counter-value red" : isSet && counter === maxValue ? "counter-value red" : "counter-value"}
            counter={isDataInvalid ? "Incorrect value!" : !isSet ? "enter values and press 'set'" : counter}
          />
        </div>
        <div className="buttons">
          <Button
            title="inc"
            onClickHandler={counterIncrement}
            disabled={!isSet || counter === maxValue}
          />
          <Button
            title="reset"
            onClickHandler={counterReset}
            disabled={!isSet || counter === startValue}
          />
        </div>
      </Counter>

      <CounterSettings storageKey="counter3" initialMax={3} initialStart={0} />
    </div>
  )
}

export default App;
