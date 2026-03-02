import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Stack,
  Button,
  Avatar,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useRouter } from 'next/router';

const ProductCard = ({ product, isWishlist, toggleWishlist }) => {
  const { title, price, oldPrice, imgCropped, colors, size, discount, userId } = product;
  const { name, image: userImage, _id, followers } = userId;
  const router = useRouter();

  return (
    <Card
      sx={{
        borderRadius: 3,
        position: 'relative',
        maxWidth: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Chip
        label={`-${discount}%`}
        size="small"
        sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          backgroundColor: 'red',
          color: 'white',
          fontWeight: 'bold',
          zIndex: 1,
        }}
      />

      <IconButton
        onClick={toggleWishlist}
        sx={{ position: 'absolute', top: 8, right: 8, backgroundColor: 'white' }}
      >
        {isWishlist ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
      </IconButton>

      <Box
        component="img"
        src={imgCropped}
        alt={title}
        sx={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: '12px 12px 0 0' }}
      />

      <CardContent
        sx={{
          textAlign: 'left',
          px: 2,
          pb: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography fontWeight="600" fontSize="1.1rem">
          {title}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 'auto' }}>
          <Box display="flex" alignItems="center" gap={1} mt={0.5}>
            <Typography fontWeight="bold" color="error" fontSize="1rem">
              ${price}
            </Typography>
            <Typography fontSize="0.9rem" sx={{ textDecoration: 'line-through' }}>
              ${oldPrice}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} my={1}>
            {colors.map((color, idx) => (
              <Box
                key={idx}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: color,
                  border: '1px solid gray',
                }}
              />
            ))}
          </Stack>

          <Stack direction="row" spacing={1} my={1}>
            {size.map((size) => (
              <Typography
                key={size}
                sx={{
                  border: '1px solid gray',
                  px: 1,
                  borderRadius: 1,
                  fontSize: '0.75rem',
                }}
              >
                {size || 'N/A'}
              </Typography>
            ))}
          </Stack>

          <Box display="flex" justifyContent="space-between" alignItems="center" pt={1}>
            <Box
              display="flex"
              alignItems="center"
              sx={{
                cursor: 'pointer',
              }}
              onClick={() => router.push(`/profile/${_id}`)}
            >
              <Avatar alt={name} src={userImage} />
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  ml: 1,
                }}
              >
                <Typography fontSize="0.9rem" ml={1}>
                  {name}
                </Typography>
                <Typography fontSize="0.8rem" ml={1}>
                  {followers?.length} followers
                </Typography>
              </Box>
            </Box>
            <Button size="small" sx={{ fontWeight: 'bold' }} className="!text-primary-dark">
              BUY +
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
