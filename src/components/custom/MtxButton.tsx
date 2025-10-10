"use client";

import styles from './MatrixButton.module.css';

import React, { ButtonHTMLAttributes, ReactNode } from 'react';

interface MtxButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const MtxButton: React.FC<MtxButtonProps> = ({ children, onClick, ...props }) => {
  return (
    <button 
      className={styles.matrixButton} 
      onClick={onClick}
      {...props}
      // The data-text attribute is used for the glitch effect in CSS
      data-text={children} 
    >
      {children}
    </button>
  );
};

export default MtxButton;