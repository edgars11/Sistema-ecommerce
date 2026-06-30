import React from 'react';

/**
 * Ícono de Instagram estilo lineal.
 * Admite propiedades estándar de SVG y personalización de tamaño y color.
 */
export function Instagram({ size = 24, color = 'currentColor', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Marco cuadrado con bordes redondeados */}
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      {/* Círculo central */}
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      {/* Punto de la cámara */}
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}