const VARIANT_CLASSES = {
  primary: 'bg-red-600 hover:bg-red-700 text-white',
  secondary: 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-300',
};

const Button = ({ children, variant = 'primary', className = '', ...props }) => (
  <button
    className={`px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
