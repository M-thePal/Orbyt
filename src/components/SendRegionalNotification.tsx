import { ActionProps } from 'adminjs';
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormGroup,
  Label,
  Input,
  Select,
  Text,
} from '@adminjs/design-system';
import axios from 'axios';

const SendRegionalNotification = (props: ActionProps) => {
  const { records } = props;
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [country, setCountry] = useState<any>(null); // Set to null initially
  const [countries, setCountries] = useState<any[]>([]);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/countries`)
      .then((response) => {
        setCountries(response.data);
        console.log(response.data); // Assuming the response contains an array of countries
      })
      .catch((error) => {
        console.error('Error fetching countries:', error);
      });
  }, []);

  const countryOptions = countries.map((country) => ({
    value: country.id,
    label: country.name,
  }));

  const handleSubmit = async () => {
    if (!country) {
      setStatus('error');
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/send-notification`,
        {
          title: title,
          body: description,
          countryId: country.value, // Correct usage of country.value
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
        <FormGroup>
          <Label>Select Country</Label>
          <Select
            name="country"
            value={country}
            options={countryOptions}
            onChange={(selected) => setCountry(selected)} // Set the selected country here
          />
        </FormGroup>
        <Button mt="lg" variant="primary" onClick={handleSubmit}>
          Send Notification
        </Button>
      </Box>
    </Box>
  );
};

export default SendRegionalNotification;
