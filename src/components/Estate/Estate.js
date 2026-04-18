import React from 'react';
import './Estate.css';

const Estate = ({ data }) => {
  return (
    <div className="estate">
      <div className="estate-container">
        {data ? (
          <>
            <h2>{data.name}</h2>
            <p>{data.description}</p>
          </>
        ) : (
          <p>No estate data available</p>
        )}
      </div>
    </div>
  );
};

export default Estate;
