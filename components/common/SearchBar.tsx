import React from 'react'

interface SearchBarProps {
  value : string;
  onChange: (value: string)=>void ;
  placeholder?: string;
}


export default function SearchBar(
  {value, onChange, placeholder = "Search...",
  }: SearchBarProps)
 {
  return (
    <>
      {/* Input */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 text-white outline-none border"
      />
    </>
  )
}


// 
// interface SearchBarProps {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
// }

// export default function SearchBar({
//   value,
//   onChange,
//   placeholder = "Search...",
// }: SearchBarProps) {
//   return (
//     <input
//       type="text"
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       placeholder={placeholder}
//       className="w-full border rounded-md px-4 py-2"
//     />
//   );
// }