
import { AlertCircle } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="bg-red-50 border border-red-100 rounded-xl p-5"
    >
      <div className="flex items-start gap-3">

        <AlertCircle className="text-red-500 shrink-0" size={22} />

        <div>
          <h3 className="font-semibold text-red-700">
            Something went wrong
          </h3>

          <p className="text-sm text-red-600 mt-1">
            {message}
          </p>

          {onRetry && (
            <button
              onClick={onRetry}
              className="text-sm font-semibold text-red-700 underline mt-3"
            >
              Try again
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
