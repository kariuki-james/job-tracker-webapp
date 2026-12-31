const Logo = () => {
  return (
    <span className='logo'>
      <svg
        className='logo-mark'
        viewBox='0 0 44 44'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        aria-hidden='true'
        focusable='false'
      >
        <path
          d='M6 11L14.5 33L22 18'
          stroke='var(--primary-900)'
          strokeWidth='6'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M22 18L29.5 33L38 11'
          stroke='var(--primary-500)'
          strokeWidth='6'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
      <span className='logo-word'>
        wera<span>ku</span>
      </span>
    </span>
  );
};
export default Logo;
