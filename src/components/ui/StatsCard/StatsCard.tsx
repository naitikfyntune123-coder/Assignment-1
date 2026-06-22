interface StatsCardProps {
  title: string;
  value: number | string;
}

export const StatsCard = ({
  title,
  value,
}: StatsCardProps) => {
  return (
    <div
      className="
      rounded-card
      border-2
      border-border
      bg-white
      p-4
      rounded-2xl
      shadow-sm
      mt-1
      text-left
      uppercase
    "
    >
      <p className="text-sm text-secondary">
        {title}
      </p>

      <h3 className="mt-2 text-3xl font-semibold">
        {value}
      </h3>
    </div>
  );
};