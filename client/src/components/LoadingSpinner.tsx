export default function LoadingSpinner({ message }: { message: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-12 text-gray-600">
      <span
        aria-hidden="true"
        className="h-6 w-6 rounded-full border-2 border-orange-200 border-t-orange-600 motion-safe:animate-spin"
      />
      <span>{message}</span>
    </div>
  );
}