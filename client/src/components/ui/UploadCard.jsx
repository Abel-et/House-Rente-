import { Upload } from "lucide-react";

export default function UploadCard({
  title,
  description,
  onChange,
}) {
  return (
    <label className="group cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center hover:border-blue-600 hover:bg-blue-50 transition">

      <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
        <Upload className="text-blue-600 w-7 h-7" />
      </div>

      <p className="text-center">
        <span className="text-blue-600 font-semibold">
          Click to upload
        </span>

        <br />

        {title}
      </p>

      <p className="text-sm text-gray-500 mt-2">
        {description}
      </p>

      <input
        type="file"
        className="hidden"
        accept="image/*"
        onChange={onChange}
      />
    </label>
  );
}