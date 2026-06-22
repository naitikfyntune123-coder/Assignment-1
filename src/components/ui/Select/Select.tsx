import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  className?:string
}

export const Select = ({
  value,
  options,
  onChange,
  className,
}: SelectProps) => {
  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative w-52">
        <ListboxButton
          className={clsx(
           "w-full rounded-lg border-2 border-border bg-white px-4 py-2 text-left shadow-lg",
           className
          )}
        >
          {value}
        </ListboxButton>

        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-1" />

        <ListboxOptions
          className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-white shadow-lg"
        >
          {options.map((option) => (
            <ListboxOption
              key={option}
              value={option}
              className="
              cursor-pointer
              px-4
              py-2
              hover:bg-slate-100
            "
            >
              {option}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
};