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
          d='M13 9V35'
          stroke='var(--primary-900)'
          strokeWidth='6'
          strokeLinecap='round'
        />
        <path
          d='M31 9L15 22L32 35'
          stroke='var(--primary-500)'
          strokeWidth='6'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
      <span className='logo-word'>
        kazi<span>track</span>
      </span>
    </span>
  );
};
export default Logo;
