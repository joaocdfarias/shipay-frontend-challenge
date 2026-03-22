interface InputProps {
  value: string;
  onChange: (value: string) => void;
}

function Input({ value, onChange }: InputProps) {
  return (
    <input
      type="text"
      placeholder="Digite algo..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default Input;