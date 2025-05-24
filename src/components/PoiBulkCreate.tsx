import React, { useState } from 'react';
import axios from 'axios';
import { ActionProps } from 'adminjs';
import { H1, Label, Input, Button, Box, Icon } from '@adminjs/design-system';

const PoiBulkCreate: React.FC<ActionProps> = (props) => {
  const [poiCSVFile, setPoiCSVFile] = useState<File | null>(null);

  const [result, setResult] = useState<{
    message: string;
    isSuccess: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    const formData = new FormData();

    if (poiCSVFile) formData.append('poiCsv', poiCSVFile);

    formData.append('poiGroupId', props.record?.id || '');

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v4/poi/bulk-create`,
        formData,
      );
      const { numberOfPoi } = response.data;

      setResult({
        message: `Bulk Create Operation Finished Successfully.\nNumber Of Created Poi: ${numberOfPoi}\n`,
        isSuccess: true,
      });

      setPoiCSVFile(null);
    } catch (error: unknown) {
      let errorMessage = 'Error submitting form';
      if (axios.isAxiosError(error) && error.response) {
        errorMessage = error.response.data?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      console.error('Error:', errorMessage);
      setResult({ message: errorMessage, isSuccess: false });
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
      }}
    >
      <H1 style={{ textAlign: 'center', color: '#333', fontSize: '1.5em' }}>
        Bulk Create Form
      </H1>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <Box style={{ display: 'flex', gap: '20px' }}>
          {/* Poi Files Section */}
          <Box
            style={{
              flex: 1,
              padding: '15px',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
            }}
          >
            <Label>Poi CSV File:</Label>
            <Input
              type="file"
              accept=".csv"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPoiCSVFile(e.target.files?.[0] || null)
              }
            />
          </Box>
        </Box>

        <Button type="submit" disabled={loading}>
          {loading ? 'Uploading ...' : 'Submit'}
        </Button>
      </form>

      {result && (
        <Box
          style={{
            marginTop: '20px',
            padding: '15px',
            borderRadius: '8px',
            backgroundColor: result.isSuccess ? '#d4edda' : '#f8d7da',
            border: `1px solid ${result.isSuccess ? '#c3e6cb' : '#f5c6cb'}`,
            color: result.isSuccess ? '#155724' : '#721c24',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Icon
            icon={result.isSuccess ? 'CheckCircle' : 'Error'}
            style={{ marginRight: '10px' }}
          />
          <div>{result.message}</div>
        </Box>
      )}
    </div>
  );
};

export default PoiBulkCreate;
