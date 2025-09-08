interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'footer';
  className?: string;
  onClick?: () => void;
}

export default function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const baseClasses = "font-sans text-[16px] rounded-xl px-4 py-3 transition-all duration-200 cursor-pointer";
  
  const variants = {
    primary: "bg-white text-black border-2 border-black shadow-[0px_4px_0px_6px_#000000] hover:shadow-[0px_2px_0px_3px_#000000] hover:translate-y-[2px]",
    secondary: "bg-[#ffffff] border-2 border-black text-black shadow-[0px_4px_0px_6px_#000000] hover:shadow-[0px_2px_0px_3px_#000000] hover:translate-y-[2px]",
    footer: "bg-white text-black shadow-[0px_4px_0px_6px_#333] hover:shadow-[0px_2px_0px_3px_#333] hover:translate-y-[2px]"
  };

  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      <span>{children}</span>
    </div>
  );
}