'use client';
import React, { useState } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  ListItemSecondaryAction,
  Paper,
  Divider,
  Pagination,
} from '@mui/material';
import { StyledButton } from '@/components/button/StyledButton';
import { useUsers } from '@/utils/hook/useUsers';
import { useUserById } from '@/utils/hook/useUserById';
import { useRouter } from 'next/router';
import { useFollow } from '@/utils/hook/useFollow';

const getAvatarColor = (name) => {
  const colors = ['#1976d2', '#9c27b0', '#f44336', '#00acc1'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

const ClientsPage = () => {
  const router = useRouter();
  const { userData: user } = useUserById();
  const { allUsers } = useUsers();
  const users = allUsers?.users || [];
  const { handleFollowToggle } = useFollow(user);

  const [page, setPage] = useState(1);
  const clientsPerPage = 7;

  const getInitials = (name) =>
    name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase();

  const indexOfLastClient = page * clientsPerPage;
  const indexOfFirstClient = indexOfLastClient - clientsPerPage;
  const currentClients = users.slice(indexOfFirstClient, indexOfLastClient);
  const totalPages = Math.ceil(users.length / clientsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 6, px: 2 }}>
      <Typography variant="h4" fontWeight={600} mb={3} textAlign="center">
        Clients
      </Typography>

      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <List disablePadding>
          {currentClients.map((client, index) => {
            const isFollowed = user?.following?.includes(client._id);

            return (
              <React.Fragment key={client._id}>
                <ListItem
                  sx={{
                    py: 2,
                    px: 3,
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                  onClick={() => router.push(`/profile/${client._id}`)}
                >
                  <ListItemAvatar>
                    <Avatar
                      src={client.image}
                      sx={{
                        bgcolor: getAvatarColor(client.name),
                      }}
                    >
                      {!client.image && getInitials(client.name)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={client.name}
                    secondary={client.email}
                    primaryTypographyProps={{
                      fontWeight: 500,
                      fontSize: '1.1rem',
                    }}
                  />
                  {user?._id !== client._id && (
                    <ListItemSecondaryAction>
                      <StyledButton
                        variant={isFollowed ? 'outlined' : 'contained'}
                        colorType={isFollowed ? 'cancel' : 'save'}
                        onClick={() => handleFollowToggle(client._id)}
                        sx={{ width: '120px' }}
                      >
                        {isFollowed ? 'Unfollow' : 'Follow'}
                      </StyledButton>
                    </ListItemSecondaryAction>
                  )}
                </ListItem>
                {index < currentClients.length - 1 && <Divider />}
              </React.Fragment>
            );
          })}
        </List>

        <Box sx={{ py: 2, display: 'flex', justifyContent: 'center' }}>
          <Pagination count={totalPages} page={page} onChange={handlePageChange} color="primary" />
        </Box>
      </Paper>
    </Box>
  );
};

export default ClientsPage;
