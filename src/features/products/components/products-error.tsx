interface ProductsErrorProps {
  message?: string;
}

export const ProductsError = ({ message }: ProductsErrorProps) => {
  return (
    <div className="rounded-card border border-red-200 bg-red-50 p-8">
      <p className="text-red-600">{message ?? "Something went wrong"}</p>
    </div>
  );
};
