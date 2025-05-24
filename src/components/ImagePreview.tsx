import React from 'react';
import { Box } from '@adminjs/design-system';

const ImagePreview = (props: any) => {
  const { record, property } = props;
  const imageUrl = record.params.image_url; // Make sure this key matches your record structure
  const labelText = property.label;

  if (!imageUrl) {
    // Render a fallback box when no image is available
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

  // Render the image if the URL exists
  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 4,
      }}
    >
      {/* Uncomment if you want a label */}
      {/* <label
        style={{
          color: "rgb(137, 138, 154)",
          fontWeight: 300,
          marginBottom: 4,
          fontSize: 12,
        }}
      >
        {labelText}
      </label> */}
      <img
        src={process.env.REACT_APP_S3_BASE_URL + imageUrl}
        alt="Asset Image"
        style={{ maxWidth: '50px', height: 'auto' }}
      />
    </Box>
  );
};

export default ImagePreview;
