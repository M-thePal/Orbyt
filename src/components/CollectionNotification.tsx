import React, { useState } from 'react';
import {
  Box,
  Button,
  FormGroup,
  Label,
  Input,
  Text,
} from '@adminjs/design-system';
import { ActionProps } from 'adminjs';
import axios from 'axios';

const CollectionNotification = (props: ActionProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'success' | 'error' | null>(null);
  const record = props.record?.id;
  console.log(record);
  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/send-notification`,
        {
          title: title,
          body: description,
          collectionId: record,
        },
      );
      console.log(response);
      setStatus('success');
    } catch (error: unknown) {
      console.log(error);
      setStatus('error');
    }
  };

  return (
    <Box
      flex
      flexDirection={'column'}
      justifyContent="center"
      alignItems="center"
      height="50vh"
    >
      {status && (
        <Box>
          {status === 'success' && (
            <Text mt="lg" color="green">
              Notification sent successfully!
            </Text>
          )}
          {status === 'error' && (
            <Text mt="lg" color="red">
              Error sending notification.
            </Text>
          )}
        </Box>
      )}
      <Box
        variant="white"
        width={1 / 2}
        boxShadow="card"
        p="xxl"
        bgcolor="#404040"
        borderRadius="12px"
      >
        <FormGroup>
          <Label>Notification Title</Label>
          <Input
            name="title"
            value={title}
            onChange={(e: any) => setTitle(String(e.target.value))}
          />
        </FormGroup>
        <FormGroup>
          <Label>Notification Description</Label>
          <Input
            name="description"
            value={description}
            onChange={(e: any) => setDescription(String(e.target.value))}
          />
        </FormGroup>

        <Button mt="lg" variant="primary" onClick={handleSubmit}>
          Send Notification
        </Button>
      </Box>
    </Box>
  );
};

export default CollectionNotification;
