export default function Input({
  label,
  type = "text",
  placeholder,
  icon,
  ...rest // 1. Catch value, name, onChange, and required here
}) {
  return (
    <div className="space-y-2">
      <label className="font-medium">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            {icon}
          </span>
        )}

        <input
          type={type}
          placeholder={placeholder}
          {...rest} // 2. Inject value, name, and onChange dynamically into the input tag
          className={`w-full rounded-lg border border-gray-300 py-3 pr-4 outline-none focus:border-blue-600 ${
            icon ? "pl-10" : "pl-4"
          }`} // 3. Dynamic padding fix so text doesn't overlap when there is no icon
        />
      </div>
    </div>
  );
}
