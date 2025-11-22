import  "./Counter.css"

type CounterPropsType = {
  children: React.ReactNode
  className?: string
}

export const Counter = ({children, className}: CounterPropsType) => {
  return (
    <div className={className ? className : "counter"}>
      {children}
    </div>
  );
};

