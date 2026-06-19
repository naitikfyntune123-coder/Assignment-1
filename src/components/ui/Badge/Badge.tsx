import clsx from "clsx";

interface BadgeProps {
  status: "Active" | "Inactive";
}

export const Badge = ({ status }: BadgeProps) => {
  const isActive = status === "Active";

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-xl border px-3 py-1 text-xs font-medium",
        isActive
          ? "border-green-300 text-green-700"
          : "border-slate-300 text-slate-600"
      )}
    >
      <span
        className={clsx(
          "h-2 w-2 rounded-full",
          isActive
            ? "bg-green-500"
            : "bg-slate-400"
        )}
      />

      {status}
    </span>
  );
};