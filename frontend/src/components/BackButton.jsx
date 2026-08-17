import React from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ to, label = '← Quay lại', style = {} }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to);
      return;
    }

    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      style={{
        margin: '12px 0 20px',
        padding: '10px 16px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        background: '#fff',
        color: '#333',
        cursor: 'pointer',
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        ...style,
      }}
    >
      {label}
    </button>
  );
};

export default BackButton;
