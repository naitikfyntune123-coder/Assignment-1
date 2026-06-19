import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";

interface SelectProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export const Select = ({
  value,
  options,
  onChange,
}: SelectProps) => {
  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative w-52">
        <ListboxButton
          className="w-full rounded-lg border-2 border-border bg-white px-4 py-2 text-left shasow-lg"
        >
          {value}
        </ListboxButton>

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