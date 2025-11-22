import { useEffect, useState } from "react";
import { CounterValue } from "../CounterValue/CounterValue";
import { Button } from "../Button/Button";
import { Counter } from "../Counter/Counter";
import { InputNumber } from "../inputNumber/InputNumber";

type CounterWithSettingsProps = {
  storageKey: string;
  initialMax: number;
  initialStart: number;
};

export const CounterSettings = ({ storageKey, initialMax, initialStart }: CounterWithSettingsProps) => {
  const [maxValue, setMaxValue] = useState(initialMax);
  const [startValue, setStartValue] = useState(initialStart);
  const [counter, setCounter] = useState(initialStart);
  const [isSet, setIsSet] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const isDataInvalid = startValue < 0 || maxValue <= startValue;

  useEffect(() => {
    const storedMax = localStorage.getItem(storageKey + "_max");
    const storedStart = localStorage.getItem(storageKey + "_start");
    const storedCounter = localStorage.getItem(storageKey + "_counter");

    if (storedMax && storedStart && storedCounter) {
      setMaxValue(JSON.parse(storedMax));
      setStartValue(JSON.parse(storedStart));
      setCounter(JSON.parse(storedCounter));
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey + "_max", JSON.stringify(maxValue));
    localStorage.setItem(storageKey + "_start", JSON.stringify(startValue));
    localStorage.setItem(storageKey + "_counter", JSON.stringify(counter));
  }, [maxValue, startValue, counter, storageKey]);

  const handleSetValue = () => {
    setCounter(startValue);
    setIsSet(true);
    setIsEditing(false);
  };

  const counterIncrement = () => {
    if (counter < maxValue) setCounter(counter + 1);
  };

  const counterReset = () => setCounter(startValue);

  const handleMaxValueChange = (value: number) => {
    setMaxValue(value);
    setIsSet(false);
  };

  const handleStartValueChange = (value: number) => {
    setStartValue(value);
    setIsSet(false);
  };

  return (
    <Counter>
      <div className="screen">
        {isEditing ? (
          <>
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
          </>
        ) : (
          <CounterValue
            className={isDataInvalid ? "counter-value red" : isSet && counter === maxValue ? "counter-value red" : "counter-value"}
            counter={isDataInvalid ? "Incorrect value!" : !isSet ? "enter values and press 'set'" : counter}
          />
        )}
      </div>

      <div className="buttons">
        {isEditing ? (
          <Button
            title="set"
            disabled={isDataInvalid}
            onClickHandler={handleSetValue}
          />
        ) : (
          <>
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
            <Button
              title="set"
              onClickHandler={() => setIsEditing(true)}
            />
          </>
        )}
      </div>
    </Counter>
  );
};
