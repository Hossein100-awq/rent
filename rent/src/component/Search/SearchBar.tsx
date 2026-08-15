'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Slider,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
} from '@mui/material';

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('fa-IR').format(value);
};

const SearchBar = () => {
  const [transactionType, setTransactionType] = useState<string>('sale');
  const [priceRange, setPriceRange] = useState<number[]>([500000000, 5000000000]);
  const [areaRange, setAreaRange] = useState<number[]>([50, 200]);
  const [bedrooms, setBedrooms] = useState<string | null>('1');
  const [propertyType, setPropertyType] = useState<string | null>('apartment');

  const handleTransactionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTransactionType((event.target as HTMLInputElement).value);
  };

  const handleBedroomsChange = (event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    setBedrooms(newValue);
  };

  const handlePropertyTypeChange = (event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    setPropertyType(newValue);
  };

  const handleClearFilters = () => {
    setTransactionType('sale');
    setPriceRange([500000000, 5000000000]);
    setAreaRange([50, 200]);
    setBedrooms(null);
    setPropertyType(null);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        p: 2.5,
        border: '1px solid #eef0f4',
        borderRadius: 3,
        backgroundColor: '#fff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
        width: '100%',
        maxWidth: 360,
        direction: 'rtl', 
      }}
    >
      <Box>
        <Typography sx={{textAlign:'left'}} variant="subtitle2" fontWeight="bold" gutterBottom color="text.primary">
          نوع معامله
        </Typography>
        <FormControl>
          <RadioGroup
            aria-labelledby="transaction-type-radio-group"
            name="transaction-type"
            value={transactionType}
            onChange={handleTransactionChange}
            sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0.5 }}
          >
            <FormControlLabel value="sale" control={<Radio size="small" sx={{ p: 0.5 }} />} label="فروش" sx={{ '& .MuiTypography-root': { fontSize: '0.85rem' } }} />
            <FormControlLabel value="rent" control={<Radio size="small" sx={{ p: 0.5 }} />} label="اجاره" sx={{ '& .MuiTypography-root': { fontSize: '0.85rem' } }} />
            <FormControlLabel value="presale" control={<Radio size="small" sx={{ p: 0.5 }} />} label="پیش‌فروش" sx={{ '& .MuiTypography-root': { fontSize: '0.85rem' } }} />
            <FormControlLabel value="exchange" control={<Radio size="small" sx={{ p: 0.5 }} />} label="مبادله" sx={{ '& .MuiTypography-root': { fontSize: '0.85rem' } }} />
          </RadioGroup>
        </FormControl>
      </Box>

      <Box>
        <Typography sx={{textAlign:'left'}} variant="subtitle2" fontWeight="bold" gutterBottom color="text.primary">
          قیمت <Typography component="span" variant="caption" color="text.secondary">(تومان)</Typography>
        </Typography>
        <Slider
          value={priceRange}
          onChange={(e, newValue) => setPriceRange(newValue as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={10000000000}
          step={100000000}
          valueLabelFormat={formatPrice}
          disableSwap
          size="small"
          sx={{
            mt: 1,
            '& .MuiSlider-thumb': {
              height: 16, width: 16,
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              '&:hover, &.Mui-focusVisible': { boxShadow: '0 0 0 6px rgba(25, 118, 210, 0.16)' },
            },
            '& .MuiSlider-rail': { height: 4, opacity: 0.15 },
            '& .MuiSlider-track': { height: 4 }, 
          }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            تا: {formatPrice(priceRange[1])}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            از: {formatPrice(priceRange[0])}
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography sx={{textAlign:'left'}} variant="subtitle2" fontWeight="bold" gutterBottom color="text.primary">
          متراژ <Typography component="span" variant="caption" color="text.secondary">(متر)</Typography>
        </Typography>
        <Slider
          value={areaRange}
          onChange={(e, newValue) => setAreaRange(newValue as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={500}
          step={10}
          disableSwap
          size="small"
          sx={{
            mt: 1,
            '& .MuiSlider-thumb': {
              height: 16, width: 16,
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              '&:hover, &.Mui-focusVisible': { boxShadow: '0 0 0 6px rgba(25, 118, 210, 0.16)' },
            },
            '& .MuiSlider-rail': { height: 4, opacity: 0.15 },
            '& .MuiSlider-track': { height: 4 },
          }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            تا: {areaRange[1]} متر
          </Typography>
          <Typography variant="caption" color="text.secondary">
            از: {areaRange[0]} متر
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography sx={{textAlign:'left'}} variant="subtitle2" fontWeight="bold" gutterBottom color="text.primary">
          تعداد خواب
        </Typography>
        <ToggleButtonGroup
          value={bedrooms}
          exclusive
          onChange={handleBedroomsChange}
          aria-label="bedrooms"
          sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, width: '100%' }}
        >
          {[1, 2, 3, 4].map((num) => (
            <ToggleButton 
              key={num} 
              value={num.toString()} 
              sx={{ 
                py: 0.75,
                border: '1px solid #e0e0e0 !important', 
                borderRadius: '8px !important',
                fontSize: '0.85rem',
                color: 'text.secondary',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: '#fff',
                  '&:hover': { backgroundColor: 'primary.dark' }
                }
              }}
            >
              {num}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <Box>
        <Typography sx={{textAlign:'left'}} variant="subtitle2" fontWeight="bold" gutterBottom color="text.primary">
          نوع ملک
        </Typography>
        <ToggleButtonGroup
          value={propertyType}
          exclusive
          onChange={handlePropertyTypeChange}
          aria-label="property type"
          sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1, width: '100%' }}
        >
          {[
            { label: 'آپارتمان', value: 'apartment' },
            { label: 'ویلایی', value: 'villa' },
            { label: 'زمین', value: 'land' },
            { label: 'اداری', value: 'office' },
          ].map((item) => (
            <ToggleButton 
              key={item.value} 
              value={item.value} 
              sx={{ 
                py: 0.75, 
                border: '1px solid #e0e0e0 !important', 
                borderRadius: '8px !important',
                fontSize: '0.85rem',
                color: 'text.secondary',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: '#fff',
                  '&:hover': { backgroundColor: 'primary.dark' }
                }
              }}
            >
              {item.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <Divider sx={{ my: 0.5, borderColor: '#f0f0f0' }} />

      <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
        <Button 
          variant="contained" 
          color="primary" 
          fullWidth 
          size="medium"
          sx={{ boxShadow: 'none', borderRadius: '8px', fontWeight: 'bold' }}
          onClick={() => console.log({ transactionType, priceRange, areaRange, bedrooms, propertyType })}
        >
          اعمال فیلتر
        </Button>
        <Button 
          variant="contained" 
          fullWidth 
          size="medium"
          onClick={handleClearFilters}
          sx={{ 
            backgroundColor: '#f1f3f5', 
            color: '#495057', 
            borderRadius: '8px',
            boxShadow: 'none',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#e9ecef' } 
          }}
        >
          پاک کردن
        </Button>
      </Box>
    </Box>
  );
};

export default SearchBar;