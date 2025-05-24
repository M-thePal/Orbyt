// components/AdminUserSearch.tsx

import React, { useState } from "react";
import {
  Box,
  Button,
  FormGroup,
  Input,
  Table,
  Header,
} from "@adminjs/design-system";
import axios from "axios";
import { ActionProps } from "adminjs";

// Define the User interface
interface User {
  id: string;
  username: string;
  email: string;
  // Add other fields as necessary
}

const AdminUserSearch = ( props: ActionProps ) => {
    const { records } = props;


  const [searchTerm, setSearchTerm] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [transferAssetLoading, setTransferAssetLoading] = useState<boolean>(false);
  const [transferAssetApiMessge, setTransferAssetApiMessage] = useState<string>("");
  const [assetTransferSuccess, setAssetTransferSuccess] = useState<boolean>(false);

  if(!records || records.length !== 1) {
    return (
        <Box
            mt='lg'
            style={{
                backgroundColor: "#f8d7da",
                padding: "10px",
                borderRadius: "4px",
                color: "#721c24",
            }}
        >
            Please select exactly one record to transfer an asset.
        </Box>
    );
}

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    // if (!searchTerm.trim()) {
    //     setError('Please enter a username to search.');
    //     setUsers([]);
    //     return;
    // }

    setLoading(true);
    setError("");
    setUsers([]);

    try {
      const response = await axios
        .post(`${process.env.REACT_APP_BACKEND_BASE_URL}/v3/admin/user-search`, {
          email: searchTerm,
        })
        .then((res) => {
          return res.data;
        });

      setUsers(response);
      // onSuccess();
    } catch (err: any) {
      console.error("Error fetching users:", err);
      setError(
        err.response?.data?.error || "Failed to fetch users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTransferAsset = async (userId: string) => {
    setTransferAssetLoading(true);
    setTransferAssetApiMessage("");

    try {
      await axios.post(
        `${process.env.REACT_APP_BACKEND_BASE_URL}/v3/assets/transfer`,
        {
            user_id: userId,
            asset_id: records[0].id,
        },
        {
            headers: {
                'x-admin-transfer': 'true'
            }
        }
    );
      setTransferAssetApiMessage("Asset transferred successfully.");
        setAssetTransferSuccess(true);
    } catch (err: any) {
        console.error(err)
        setTransferAssetApiMessage(
            err.response.data.message || "Failed to transfer asset. Please try again."
        );
    }

    setTransferAssetLoading(false);
  }

  return (
    <Box variant='grey'>
      <Box
        variant='white'
        p='lg'
        style={{ maxWidth: "800px", margin: "0 auto" }}
      >
        <Header.H1>User Search</Header.H1>
        <form onSubmit={handleSearch}>
          <FormGroup>
            <Input
              type='text'
              name='email'
              label='Email'
              placeholder='Enter email...'
              value={searchTerm}
              onChange={(e: any) => setSearchTerm(e.target.value)}
            />
          </FormGroup>
          <Button type='submit' variant='primary' disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </Button>
        </form>

        {
            transferAssetApiMessge && (
                <Box
                    mt='lg'
                    style={{
                        padding: "10px",
                        borderRadius: "4px",
                        color: "blue",
                    }}
                >
                    {transferAssetApiMessge}
                </Box>
            )
        }

        {error && (
          <Box
            mt='lg'
            style={{
              backgroundColor: "#f8d7da",
              padding: "10px",
              borderRadius: "4px",
              color: "#721c24",
            }}
          >
            {error}
          </Box>
        )}

        {users.length > 0 && (
          <Box mt='xl'>
            <Header.H2>Search Results:</Header.H2>
            <Table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
                  {/* <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>ID</th> */}
                  <th
                    style={{ padding: "10px", borderBottom: "1px solid #ddd" }}
                  >
                    Username
                  </th>
                  <th
                    style={{ padding: "10px", borderBottom: "1px solid #ddd" }}
                  >
                    Email
                  </th>
                  <th
                    style={{ padding: "10px", borderBottom: "1px solid #ddd" }}
                  >
                    Actions
                  </th>
                  {/* Add more headers if needed */}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} style={{ borderBottom: "1px solid #ddd" }}>
                    {/* <td style={{ padding: '10px' }}>{user.id}</td> */}
                    <td style={{ padding: "10px" }}>{user.username}</td>
                    <td style={{ padding: "10px" }}>{user.email}</td>
                    <td style={{ padding: "10px" }}>
                      <Button
                        variant='primary'
                        onClick={() => {handleTransferAsset(user.id)}}
                        disabled={assetTransferSuccess}
                      >
                        Transfer Asset
                      </Button>
                    </td>
                    {/* Add more cells if needed */}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Box>
        )}

        {!loading && users.length === 0 && searchTerm && !error && (
          <Box
            mt='lg'
            style={{
              backgroundColor: "#d1ecf1",
              padding: "10px",
              borderRadius: "4px",
              color: "#0c5460",
            }}
          >
            No users found for "{searchTerm}".
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AdminUserSearch;
