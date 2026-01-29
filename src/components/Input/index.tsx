import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input(props: InputProps) {
  return (
    <input
      className='bg-white h-9 py-2 px-2 border-2 rounded-md mb-4 outline-none'
      {...props}
    />
  );
}
