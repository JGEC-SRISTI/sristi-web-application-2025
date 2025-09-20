import React from "react";

interface InputProps {
	type: string;
	placeholder: string;
}

const Input = ({ type, placeholder }: InputProps) => {
	return (
		<>
			<input
				type={type}
				placeholder={placeholder}
				className="rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
			/>
		</>
	);
};

export default Input;
