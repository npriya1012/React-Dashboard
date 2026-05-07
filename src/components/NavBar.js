import React from 'react';

const Navbar = ({ toggleTheme }) => {
  return (
    <div style={{ padding: 10, background: '#222', color: '#fff' }}>
      Dashboard
      <button onClick={toggleTheme} style={{ float: 'right' }}>
        Toggle Theme
      </button>
    </div>
  );
};

export default Navbar;