import React from 'react';
import { Box } from '@adminjs/design-system';

const PoiGroupIconPreview = (props: any) => {
  const { record } = props;
  const imageUrl = record.params.icon; // Make sure this key matches your record structure

  if (!imageUrl) {
    return (
      <Box
        style={{
          width: '50px',
          backgroundColor: '#f0f0f0',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          border: '1px solid #d3d3d3',
          borderRadius: '8px',
        }}
      >
        <span
          style={{
            color: '#a0a0a0',
            fontSize: '14px',
            fontStyle: 'italic',
          }}
        >
          No image
        </span>
      </Box>
    );
  }

  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 4,
      }}
    >
      <img
        src={process.env.REACT_APP_S3_BASE_URL + imageUrl}
        alt="Brand Logo"
        style={{ maxWidth: '50px', height: 'auto' }}
      />
    </Box>
  );
};

export default PoiGroupIconPreview;
