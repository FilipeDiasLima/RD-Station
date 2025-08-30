
export function SelectCard({ children, isSelected, ...rest }) {
  return (
    <li className="mb-2 border border-gray-300 p-4 rounded-lg hover:bg-gray-200/35 transition-colors duration-200" style={{
      borderColor: isSelected ? '#3b82f6' : '#d1d5db'
    }}>
      {children}
    </li>
  )
}
