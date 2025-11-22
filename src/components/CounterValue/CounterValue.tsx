import './CounterValue.css'

type CounterValuePropsType = {
  counter: number | string;
  className?: string
}

export const CounterValue = ({counter, className}: CounterValuePropsType) => {
  return (
    <div className={className}>
      {counter}
    </div>
  );
};
