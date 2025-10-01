// components/Alert.jsx
export default function Alert({ message, type = "error" }) {
  const color = type === "error" ? "red" : "green";

  return (
    <div className={`p-2 mb-4 text-${color}-700 bg-${color}-100 border border-${color}-300 rounded`}>
      {message}
    </div>
  );
}
