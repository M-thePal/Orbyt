import React from 'react';
import { Box } from '@adminjs/design-system';

const FeedImagePreview = (props: any) => {
    const { record, property } = props;
    const imageUrl = record.params.feed_url; // Make sure this key matches your record structure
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
            <img
                src={process.env.REACT_APP_S3_BASE_URL + imageUrl}
                alt="Feed Image"
                style={{ maxWidth: '50px', height: 'auto' }}
            />
        </Box>
    );
};

export default FeedImagePreview;
