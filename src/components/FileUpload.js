import React, { useEffect, useState, useCallback } from 'react';
import { Box, Typography, Button } from '@mui/material';
import Cropper from 'react-easy-crop';
import getCroppedImg from '@/utils/image/cropImage';

const FileUpload = ({
  label = 'Upload File',
  name,
  setValue,
  watch,
  clearErrors,
  errors,
  accept = 'image/*',
  originalImage = null,
  croppedImage = null,
  originalUrl,
  setOriginalUrl,
  croppedAreaPixels,
  setCroppedAreaPixels,
}) => {
  const originalName = `${name}Original`;
  const croppedName = `${name}Cropped`;

  const file = watch(originalName) || watch(croppedName);

  const [fileName, setFileName] = useState('');
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (file && file.length > 0) {
      const first = file[0];
      if (first instanceof File) {
        const objectUrl = URL.createObjectURL(first);
        setOriginalUrl(objectUrl);
        setFileName(first.name);
        return () => URL.revokeObjectURL(objectUrl);
      } else if (typeof first === 'string') {
        setOriginalUrl(first);
        setFileName(first.split('/').pop());
      }
    } else if (originalImage) {
      setOriginalUrl(originalImage);
      setFileName(originalImage.split('/').pop());
    } else {
      setOriginalUrl(null);
      setFileName('');
    }
  }, [file, originalImage, setOriginalUrl]);

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setValue(originalName, [selectedFile], { shouldValidate: true });
      clearErrors(originalName);
      setFileName(selectedFile.name);
      setOriginalUrl(URL.createObjectURL(selectedFile));
    }
  };

  const onCropComplete = useCallback(
    (croppedArea, croppedAreaPixels) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    [setCroppedAreaPixels]
  );

  // Save cropped image
  const handleSaveCrop = async () => {
    const croppedFile = await getCroppedImg(originalUrl, croppedAreaPixels);

    // Save cropped file to correct field
    setValue(croppedName, [croppedFile], { shouldValidate: true });
    clearErrors(croppedName);
  };

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <input
          type="file"
          id={originalName}
          accept={accept}
          style={{ display: 'none' }}
          onChange={handleChange}
        />
        <label htmlFor={originalName}>
          <Button variant="outlined" component="span">
            Choose File
          </Button>
        </label>
        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
          {fileName || 'No file chosen'}
        </Typography>
      </Box>

      {errors[originalName] && (
        <Typography variant="caption" color="error">
          {errors[originalName].message}
        </Typography>
      )}

      {originalUrl && (
        <Box sx={{ mt: 2, position: 'relative', width: '100%', height: 400 }}>
          <Cropper
            image={originalUrl}
            crop={crop}
            zoom={zoom}
            aspect={4 / 3}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </Box>
      )}

      {/* {originalUrl && (
        <Button sx={{ mt: 2 }} variant="contained" onClick={handleSaveCrop}>
          Save Crop
        </Button>
      )} */}
    </Box>
  );
};

export default FileUpload;
