import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  H1,
  Label,
  Table,
  TableCell,
  TableRow,
  Select,
  Button,
} from '@adminjs/design-system';
import { ActionProps } from 'adminjs';

type ChallengeParticipant = {
  id: string;
  username: string;
  totalItemsCollected: number;
  points: number;
  rank: number;
};

type ChallengeData = {
  id: string;
  translations: Array<{
    languageId: string;
    name: string;
    description: string | null;
  }>;
  participants: ChallengeParticipant[];
  beginAt: string;
  endAt: string;
};

const LeaderBoard: React.FC<ActionProps> = (props) => {
  const challengeId = props.record?.id;
  const [challengeData, setChallengeData] = useState<ChallengeData | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'points' | 'rank'>('points');

  const sortByOptions = [
    { value: 'points', label: 'Points' },
    { value: 'rank', label: 'Rank' },
  ];

  const fetchChallengeData = async () => {
    if (!challengeId) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/challenge-participants/${challengeId}?sortBy=${sortBy}`,
      );
      console.log(response);
      setChallengeData(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching challenge data:', err);
      setError('Failed to load challenge leaderboard');
      setChallengeData(null);
    } finally {
      setLoading(false);
    }
  };

  const challengeName =
    challengeData?.translations.find((t) => t.name)?.name ||
    'Unnamed Challenge';

  const participants = challengeData?.participants || [];

  return (
    <Box
      style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #ddd',
      }}
    >
      <H1 style={{ textAlign: 'center', marginBottom: '20px' }}>
        Leaderboard: {challengeName}
      </H1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <Select
          options={sortByOptions}
          value={sortByOptions.find((opt) => opt.value === sortBy)}
          onChange={(selected) =>
            setSortBy(selected?.value as 'points' | 'rank')
          }
        />
        <Button onClick={fetchChallengeData} disabled={loading}>
          {loading ? 'Loading...' : 'Load Leaderboard'}
        </Button>
      </div>

      {/* Show error or message */}
      {error && (
        <Label style={{ color: 'red', marginBottom: '20px' }}>{error}</Label>
      )}

      {!challengeData && !loading && !error && (
        <Label>Please click "Load Leaderboard" to see results.</Label>
      )}

      {/* Show table only if participants exist */}
      {participants.length === 0 && !loading && !error && (
        <Label>No participants found.</Label>
      )}

      {participants.length > 0 && (
        <Table>
          <thead>
            <TableRow>
              <TableCell>Rank</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Total Items Collected</TableCell>
            </TableRow>
          </thead>
          <tbody>
            {participants.map((participant) => (
              <TableRow key={participant.id}>
                <TableCell>{participant.rank}</TableCell>
                <TableCell>{participant.username}</TableCell>
                <TableCell>{participant.totalItemsCollected}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}
    </Box>
  );
};

export default LeaderBoard;
