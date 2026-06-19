import  { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = ({
  className,
  ...props
}: InputProps) => {
  return (
    <input
      className={clsx(
        "w-full rounded-lg border-2 border-border px-4 py-2 outline-none",
        "focus:ring-2 focus:ring-slate-200",
        className
      )}
      {...props}
    />
  );
};