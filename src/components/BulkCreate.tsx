import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ActionProps } from 'adminjs';
import {
  H1,
  Label,
  Input,
  Select,
  Button,
  Box,
  Icon,
} from '@adminjs/design-system';

const BulkCreate: React.FC<ActionProps> = (props) => {
  const [assetsCSVFile, setAssetsCSVFile] = useState<File | null>(null);
  const [assetsImageFile, setAssetsImageFile] = useState<File | null>(null);
  const [assetsSoundFile, setAssetsSoundFile] = useState<File | null>(null);
  const [assetsGLBFile, setAssetsGLBFile] = useState<File | null>(null);
  const [prizeCSVFile, setPrizeCSVFile] = useState<File | null>(null);
  const [prizeImageFile, setPrizeImageFile] = useState<File | null>(null);
  const [prizeSoundFile, setPrizeSoundFile] = useState<File | null>(null);
  const [prizeGLBFile, setPrizeGLBFile] = useState<File | null>(null);
  const [beginLatitude, setBeginLatitude] = useState('');
  const [beginLongitude, setBeginLongitude] = useState('');
  const [endLatitude, setEndLatitude] = useState('');
  const [endLongitude, setEndLongitude] = useState('');
  const [radius, setRadius] = useState('');
  const [challengeId, setChallengeId] = useState<{
    value: string;
    label: string;
  } | null>(null);
  const [selectedChallengeData, setSelectedChallengeData] = useState<any>(null);
  const [tierId, setTierId] = useState<{ value: string; label: string } | null>(
    null,
  );
  const [result, setResult] = useState<{
    message: string;
    isSuccess: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [challenges, setChallenges] = useState<any[]>([]);
  const [cityId, setCityId] = useState<{ value: string; label: string } | null>(
    null,
  );
  const [city, setCities] = useState<any[]>([]);

  // Fetch challenges and cities on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [challengesResponse, cityResponse] = await Promise.all([
          axios.get(
            `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/challenges`,
          ),
          axios.get(`${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/cities`),
        ]);
        setChallenges(challengesResponse.data);
        setCities(cityResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const challengeOptions = challenges.map((challenge) => ({
    value: challenge.id,
    label: challenge.name,
  }));

  const cityOptions = city.map((city) => ({
    value: city.id,
    label: city.name,
  }));

  const handleChallengeChange = (
    selected: { value: string; label: string } | null,
  ) => {
    setChallengeId(selected);
    setTierId(null); // Reset tier when challenge changes
    if (!selected) {
      setSelectedChallengeData(null);
      return;
    }
    const foundChallenge = challenges.find((c) => c.id === selected.value);
    setSelectedChallengeData(foundChallenge || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isCityAndRadiusDefined = cityId && radius;
    const isManualCoordinatesDefined =
      beginLatitude && beginLongitude && endLatitude && endLongitude;

    if (
      (isCityAndRadiusDefined && isManualCoordinatesDefined) ||
      (!isCityAndRadiusDefined && !isManualCoordinatesDefined)
    ) {
      setResult({
        message:
          'Please define either city and radius or manual coordinates, but not both.',
        isSuccess: false,
      });
      return;
    }

    setLoading(true);
    const formData = new FormData();

    if (assetsCSVFile) formData.append('assetsCsv', assetsCSVFile);
    if (assetsImageFile) formData.append('assetsImage', assetsImageFile);
    if (assetsSoundFile) formData.append('assetsSound', assetsSoundFile);
    if (assetsGLBFile) formData.append('assetsGLB', assetsGLBFile);
    if (prizeCSVFile) formData.append('prizeCsv', prizeCSVFile);
    if (prizeImageFile) formData.append('prizeImage', prizeImageFile);
    if (prizeSoundFile) formData.append('prizeSound', prizeSoundFile);
    if (prizeGLBFile) formData.append('prizeGLB', prizeGLBFile);
    if (isCityAndRadiusDefined) {
      formData.append('city_id', cityId?.value || '');
      formData.append('radius', radius);
    } else if (isManualCoordinatesDefined) {
      formData.append('startLatitude', beginLatitude);
      formData.append('startLongitude', beginLongitude);
      formData.append('endLatitude', endLatitude);
      formData.append('endLongitude', endLongitude);
    }
    formData.append('collection_id', props.record?.id || '');

    if (challengeId) formData.append('challenge_id', challengeId.value);
    if (tierId) formData.append('tier_id', tierId.value);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/bulkCreate`,
        formData,
      );
      const { numberOfAssets, numberOfPrizes } = response.data;
      setResult({
        message: `Bulk Create Operation Finished Successfully.\nNumber Of Created Assets: ${numberOfAssets}\nNumber Of Created Prizes: ${numberOfPrizes}`,
        isSuccess: true,
      });

      // Reset form
      setAssetsCSVFile(null);
      setAssetsImageFile(null);
      setAssetsSoundFile(null);
      setAssetsGLBFile(null);
      setPrizeCSVFile(null);
      setPrizeImageFile(null);
      setPrizeSoundFile(null);
      setPrizeGLBFile(null);
      setBeginLatitude('');
      setBeginLongitude('');
      setEndLatitude('');
      setEndLongitude('');
      setChallengeId(null);
      setTierId(null);
      setCityId(null);
      setRadius('');
      setSelectedChallengeData(null);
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

  // Conditional Rendering Logic
  const challengeHasTiers =
    selectedChallengeData &&
    Array.isArray(selectedChallengeData.tiers) &&
    selectedChallengeData.tiers.length > 0;

  const showTierDropdown = prizeCSVFile && challengeHasTiers;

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
          {/* Assets Files Section */}
          <Box
            style={{
              flex: 1,
              padding: '15px',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
            }}
          >
            <h2>Assets Files</h2>
            <Label>Assets CSV File:</Label>
            <Input
              type="file"
              accept=".csv"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAssetsCSVFile(e.target.files?.[0] || null)
              }
            />
            <Label>Assets Image File:</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAssetsImageFile(e.target.files?.[0] || null)
              }
            />
            <Label>Assets Sound File:</Label>
            <Input
              type="file"
              accept="audio/*"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAssetsSoundFile(e.target.files?.[0] || null)
              }
            />
            <Label>Assets GLB File:</Label>
            <Input
              type="file"
              accept=".glb"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAssetsGLBFile(e.target.files?.[0] || null)
              }
            />
          </Box>
          {/* Prize Files Section */}
          <Box
            style={{
              flex: 1,
              padding: '15px',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
            }}
          >
            <h2>Prize Files</h2>
            <Label>Prize CSV File:</Label>
            <Input
              type="file"
              accept=".csv"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPrizeCSVFile(e.target.files?.[0] || null)
              }
            />
            <Label>Prize Image File:</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPrizeImageFile(e.target.files?.[0] || null)
              }
            />
            <Label>Prize Sound File:</Label>
            <Input
              type="file"
              accept="audio/*"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPrizeSoundFile(e.target.files?.[0] || null)
              }
            />
            <Label>Prize GLB File:</Label>
            <Input
              type="file"
              accept=".glb"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPrizeGLBFile(e.target.files?.[0] || null)
              }
            />
          </Box>
        </Box>

        <Box
          style={{
            marginBottom: '20px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
          }}
        >
          <h2 style={{ fontSize: '1.2em', marginBottom: '10px' }}>
            Select Location
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Choose a city and radius or enter coordinates manually:
          </p>
          <Box style={{ display: 'flex', gap: '20px' }}>
            {/* City and Radius Selection on the left */}
            <Box style={{ flex: 1 }}>
              <Label>Select A Point</Label>
              <Select
                value={cityId}
                onChange={(selected) => setCityId(selected)}
                options={cityOptions}
                placeholder="Choose a city"
              />
              <Label>Radius</Label>
              <Input
                style={{ width: '371px' }}
                type="text"
                value={radius}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setRadius(e.target.value)
                }
                placeholder="Enter radius in meter"
              />
            </Box>
            {/* Manual Latitude and Longitude Input on the right */}
            <Box style={{ flex: 1 }}>
              <Label>Begin Latitude</Label>
              <Input
                type="text"
                value={beginLatitude}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setBeginLatitude(e.target.value)
                }
                placeholder="Enter begin latitude"
              />
              <Label>Begin Longitude</Label>
              <Input
                type="text"
                value={beginLongitude}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setBeginLongitude(e.target.value)
                }
                placeholder="Enter begin longitude"
              />
              <Label>End Latitude</Label>
              <Input
                type="text"
                value={endLatitude}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEndLatitude(e.target.value)
                }
                placeholder="Enter end latitude"
              />
              <Label>End Longitude</Label>
              <Input
                type="text"
                value={endLongitude}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEndLongitude(e.target.value)
                }
                placeholder="Enter end longitude"
              />
            </Box>
          </Box>
        </Box>

        {/* Challenge Selection */}
        <Label>Challenge</Label>
        <Select
          value={challengeId}
          onChange={handleChallengeChange}
          options={challengeOptions}
        />

        {/* Tier Selection - shown only if prize CSV is selected AND challenge has tiers */}
        {showTierDropdown && (
          <>
            <Label>Tier</Label>
            <Select
              value={tierId}
              onChange={setTierId}
              options={selectedChallengeData.tiers.map((tier: any) => ({
                value: tier.id,
                label: tier.name,
              }))}
            />
          </>
        )}

        {/* Submit Button */}
        <Button type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Submit'}
        </Button>
      </form>

      {/* Result Message Box */}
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

export default BulkCreate;
