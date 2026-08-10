const STORAGE_KEYS = {
  user: 'fashionAssistantUser',
  guestGender: 'fashionAssistantGuestGender',
  detectedStyle: 'fashionAssistantDetectedStyle',
  selectedOccasion: 'fashionAssistantSelectedOccasion',
};

const TOP_ITEMS = {
  Men: [
    { name: 'Classic Knit Polo', type: 'Polo', category: 'Polos', price: '$78', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Tailored Oxford Shirt', type: 'Shirt', category: 'Shirts', price: '$84', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80' },
    { name: 'Relaxed Crew Tee', type: 'T-Shirt', category: 'T-Shirts', price: '$46', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Fine-Gauge Sweater', type: 'Sweater', category: 'Knitwear', price: '$96', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Urban Hoodie', type: 'Hoodie', category: 'Outerwear', price: '$72', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
  ],
  Women: [
    { name: 'Soft Knit Tee', type: 'T-Shirt', category: 'T-Shirts', price: '$42', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80' },
    { name: 'Clean White Shirt', type: 'Shirt', category: 'Shirts', price: '$58', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Ribbed Crop Top', type: 'Crop Top', category: 'Tops', price: '$38', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Cashmere Sweater', type: 'Sweater', category: 'Knitwear', price: '$95', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Layered Hoodie', type: 'Hoodie', category: 'Outerwear', price: '$69', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
  ],
};

const BOTTOM_ITEMS = {
  Men: [
    { name: 'Classic Denim', type: 'Jeans', category: 'Bottoms', price: '$88', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80' },
    { name: 'Tailored Wool Trousers', type: 'Trousers', category: 'Bottoms', price: '$112', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80' },
    { name: 'Relaxed Cargo Pants', type: 'Pants', category: 'Bottoms', price: '$92', image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=600&q=80' },
    { name: 'Slim Chinos', type: 'Chinos', category: 'Bottoms', price: '$74', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Linen Utility Shorts', type: 'Shorts', category: 'Bottoms', price: '$66', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
  ],
  Women: [
    { name: 'Wide-Leg Jeans', type: 'Jeans', category: 'Bottoms', price: '$86', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80' },
    { name: 'Soft Tailored Skirt', type: 'Skirt', category: 'Bottoms', price: '$78', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80' },
    { name: 'Structured Pants', type: 'Pants', category: 'Bottoms', price: '$94', image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=600&q=80' },
    { name: 'Relaxed Linen Trousers', type: 'Trousers', category: 'Bottoms', price: '$90', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Satin Midi Skirt', type: 'Skirt', category: 'Bottoms', price: '$82', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80' },
  ],
};

const OUTFIT_DATA = {
  Casual: {
    Men: [
      { title: 'City Casual', desc: 'Sharp and relaxed', image: 'men/causal/photo_2026-08-05 21.40.19.jpeg' },
      { title: 'Weekend Reset', desc: 'Clean and easy', image: 'men/causal/photo_2026-08-05 21.40.19.jpeg' },
    ],
    Women: [
      { title: 'Casual Linen Set', desc: 'Soft layers and easy tones', image: 'women/causal/photo_2026-08-01 17.00.07.jpeg' },
      { title: 'Weekend Reset', desc: 'Relaxed and expressive', image: 'women/causal/photo_2026-08-01 17.00.20.jpeg' },
      { title: 'Modern Neutrals', desc: 'Polished and calm', image: 'women/causal/photo_2026-08-01 17.00.22.jpeg' },
      { title: 'Modern Neutrals', desc: 'Polished and calm', image: 'women/causal/photo_2026-08-01 17.00.18.jpeg' },
      { title: 'Modern Neutrals', desc: 'Polished and calm', image: 'women/causal/photo_2026-08-01 17.06.58.jpeg' },
      { title: 'Modern Neutrals', desc: 'Polished and calm', image: 'women/causal/photo_2026-08-05 21.56.22.jpeg' },
      { title: 'Modern Neutrals', desc: 'Polished and calm', image: 'women/causal/photo_2026-08-05 21.56.14.jpeg' },
    ],
  },
  Minimalist: {
    Men: [
      { title: 'Minimal Monochrome', desc: 'Tidy and polished', image: 'men/minimalist/photo_2026-08-05 21.40.03.jpeg' },
      { title: 'Clean Tailoring', desc: 'Sharp and confident', image: 'men/minimalist/photo_2026-08-05 21.40.03.jpeg' },
    ],
    Women: [
      { title: 'Minimal Black Edit', desc: 'Sharp shape and calm contrast', image: 'women/minimalist/photo_2026-08-01 17.25.17.jpeg' },
      { title: 'Monochrome Calm', desc: 'Refined and quiet', image: 'women/minimalist/photo_2026-08-01 17.00.14.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-01 17.00.12.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-01 17.00.16.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-01 17.25.20.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-05 21.56.09.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-05 21.56.24.jpeg' },
      { title: 'Soft Structure', desc: 'Easy tailoring', image: 'women/minimalist/photo_2026-08-05 21.56.27.jpeg' },
    ],
  },
  Elegant: {
    Men: [
      { title: 'Smart Weekend Look', desc: 'Structured and elevated', image: 'men/elegent/photo_2026-08-05 21.39.48.jpeg' },
      { title: 'City Tailoring', desc: 'Clean and composed', image: 'men/elegent/photo_2026-08-05 21.39.48.jpeg' },
    ],
    Women: [
      { title: 'Elegant Evening Edit', desc: 'Structured and refined', image: 'women/elegent/outfit1.jpeg' },
      { title: 'Soft Luxe Layers', desc: 'Polished and graceful', image: 'women/elegent/outfit2.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit3.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit4.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit5.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit6.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit7.jpeg' },
      { title: 'Work to Dinner', desc: 'Polished and sharp', image: 'women/elegent/outfit8.jpeg' },
    ],
  },
  'Old Money': {
    Men: [
      { title: 'Evening Sharp', desc: 'Bold and dressed up', image: 'men/elegent/photo_2026-08-05 21.39.48.jpeg' },
      { title: 'Night Out Edit', desc: 'Confident and clean', image: 'men/elegent/photo_2026-08-05 21.39.48.jpeg' },
    ],
    Women: [
      { title: 'Classic Neutral Glow', desc: 'Timeless and sculptural', image: 'women/oldmoney/outfit1.jpeg' },
      { title: 'Quiet Luxury Layers', desc: 'Textured and rich', image: 'women/oldmoney/outfit2.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit3.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit4.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit5.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit6.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit7.jpeg' },
      { title: 'Refined Evening', desc: 'Elevated confidence', image: 'women/oldmoney/outfit8.jpeg' },
    ],
  },
  Y2K: {
    Men: [
      { title: 'Y2K Street Pulse', desc: 'Bold with attitude', image: 'men/y2k/photo_2026-08-05 21.39.55.jpeg' },
      { title: 'Fresh Pop Edit', desc: 'Energetic and playful', image: 'men/y2k/photo_2026-08-05 21.39.55.jpeg' },
    ],
    Women: [
      { title: 'Y2K Glow Look', desc: 'Playful and polished', image: 'women/y2k/photo_2026-08-01 17.06.54.jpeg' },
      { title: 'Pop Contrast Edit', desc: 'Bright and confident', image: 'women/y2k/photo_2026-08-01 17.06.51.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-01 17.06.41.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-01 17.06.38.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-01 17.06.35.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-05 21.46.04.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-05 21.46.09.jpeg' },
      { title: 'Retro Energy', desc: 'Trendy and expressive', image: 'women/y2k/photo_2026-08-05 21.46.14.jpeg' },
    ],
  },
  Streetwear: {
    Men: [
      { title: 'Urban Edge', desc: 'Cool and effortless', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
      { title: 'Layered City Look', desc: 'Casual with presence', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Street Style Confidence', desc: 'Relaxed with shape', image: 'women/streetwear/photo_2026-08-01 17.25.14.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-01 17.00.09.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-01 17.00.05.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-01 17.25.09.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-01 17.07.55.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-05 21.46.25.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-05 21.46.28.jpeg' },
      { title: 'Cool Layer Edit', desc: 'Easy movement and attitude', image: 'women/streetwear/photo_2026-08-05 21.55.58.jpeg' },
    ],
  },
};

const OCCASION_DATA = {
  Office: {
    Men: [
      // {image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80' },
      { title: 'Sharp Layer', desc: 'Balanced and polished', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Office Calm', desc: 'Tailored lines and clean finish', image: 'women/officeWork/photo_2026-08-05 20.27.13.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.27.27.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.28.01.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.30.32.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.30.40.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.30.35.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/photo_2026-08-05 20.30.49.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/out1.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/out2.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/out3.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/out4.jpeg' },
      { title: 'Smart Layer', desc: 'Balanced and polished', image: 'women/officeWork/out5.jpeg' },


    ],
  },
  'First Date': {
    Men: [
      { title: 'Date Night Crisp', desc: 'Confident and effortless', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/firstDate/out1.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/firstDate/out2.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/firstDate/out3.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/firstDate/out4.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/firstDate/out5.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/FirstDate/photo_2026-08-05 19.53.05.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/FirstDate/photo_2026-08-05 19.56.03.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/FirstDate/photo_2026-08-05 19.56.38.jpeg' },
      { title: 'Glow Edit', desc: 'Gentle and polished', image: 'women/FirstDate/photo_2026-08-05 19.56.41.jpeg' },
    ],
  },
  School: {
    Men: [
      { title: 'Campus Ease', desc: 'Comfort with shape', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Campus Ease', desc: 'Comfort with shape', image: 'women/schoolUni/photo_2026-08-05 19.43.59.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.04.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.06.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.13.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.35.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.38.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.40.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.43.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.44.49.jpeg' },
      { title: 'Studious Soft', desc: 'Easy and fresh', image: 'women/schoolUni/photo_2026-08-05 19.45.06.jpeg' },
    ],
  },
  // Weekend: {
  //   Men: [
  //     { title: 'Weekend Reset', desc: 'Relaxed and expressive', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80' },
  //   ],
  //   Women: [
  //     { title: 'Weekend Reset', desc: 'Relaxed and expressive', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80' },
  //     { title: 'Free Flow', desc: 'Easy movement', image: 'https://images.unsplash.com/photo-1475180098004-b937ed8b32?auto=format&fit=crop&w=900&q=80' },
  //   ],
  // },
  'Dinner Date': {
    Men: [
      'men/streetwear/photo_2026-08-05 21.40.01.jpeg',
    ],
    Women: [
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out1.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out2.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out3.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out4.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out5.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out6.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out7.jpeg' },
      { title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out8.jpeg' },
      {title: 'Dinner Date Glow', desc: 'Elegant and inviting', image: 'women/DinnerDate/out9.jpeg' },
    ],
  },
  Party: {
    Men: [
      { title: 'Party Pulse', desc: 'Bold and confident', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out1.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out2.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out3.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out4.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out5.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out6.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out7.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out8.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out9.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out10.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out11.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out12.jpeg' },
      { title: 'Party Radiance', desc: 'Fun with edge', image: 'women/Party/out13.jpeg' },
    ],
  },
  Travel: {
    Men: [
      { title: 'Travel Ready', desc: 'Comfort with polish', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img1.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img2.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img3.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img4.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img5.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img6.jpeg' },
      { title: 'Vacation Ease', desc: 'Light layers and movement', image: 'women/travel/img7.jpeg' },
    ],
  },
  'Night Out': {
    Men: [
      { title: 'Night Out Edge', desc: 'Sharp and sleek', image: 'men/streetwear/photo_2026-08-05 21.40.01.jpeg' },
    ],
    Women: [
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out1.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out2.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out3.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out4.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out5.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out6.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out7.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out8.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out9.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out10.jpeg' },
      { title: 'Night Out Spark', desc: 'Dramatic and polished', image: 'women/NightOut/out11.jpeg' },
    ],
  },
};

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage(key, fallback = null) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function redirectTo(path) {
  window.location.href = path;
}

function normalizeGender(gender) {
  const value = `${gender || ''}`.trim().toLowerCase();
  return value === 'men' ? 'Men' : 'Women';
}

function getGenderPreference() {
  const user = loadFromStorage(STORAGE_KEYS.user, null);
  const guestGender = loadFromStorage(STORAGE_KEYS.guestGender, null);
  return normalizeGender(user?.gender || guestGender || 'Women');
}

function resolveImagePath(image, gender = getGenderPreference()) {
  if (!image || /^https?:\/\//i.test(image) || image.startsWith('data:')) {
    return image;
  }

  const selectedGender = normalizeGender(gender);
  const folder = selectedGender === 'Men' ? 'men' : 'women';

  if (image.startsWith('men/')) {
    return image;
  }

  if (image.startsWith('women/')) {
    return image.replace(/^women\//, `${folder}/`);
  }

  return `${folder}/${image}`;
}

function getTopItems(gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  return TOP_ITEMS[selectedGender] || TOP_ITEMS.Women;
}

function getBottomItems(gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  return BOTTOM_ITEMS[selectedGender] || BOTTOM_ITEMS.Women;
}

function getOutfitItems(style, gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  const normalizedStyle = style === 'Minimalist'
    ? 'Minimalist'
    : style === 'Elegant'
      ? 'Elegant'
      : style === 'Old Money'
        ? 'Old Money'
        : style === 'Streetwear'
          ? 'Streetwear'
          : style === 'Y2K'
            ? 'Y2K'
            : 'Casual';

  return OUTFIT_DATA[normalizedStyle]?.[selectedGender] || OUTFIT_DATA[normalizedStyle]?.Women || OUTFIT_DATA.Casual.Women;
}

function getOccasionItems(occasion, gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  return OCCASION_DATA[occasion]?.[selectedGender] || OCCASION_DATA[occasion]?.Women || OCCASION_DATA.Office.Women;
}

function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const topbar = document.querySelector('.topbar');
  if (!toggle || !topbar) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    topbar.classList.toggle('open');
  });
}

function initAuth() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toggleButtons = document.querySelectorAll('.auth-toggle-btn');
  const guestButton = document.querySelector('.guest-open');
  const guestModal = document.querySelector('.guest-modal');
  const guestClose = document.querySelector('.guest-close');

  function setAuthMode(mode) {
    const isRegister = mode === 'register';
    loginForm?.classList.toggle('hidden', isRegister);
    registerForm?.classList.toggle('hidden', !isRegister);
    toggleButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.mode === mode);
    });
  }

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => setAuthMode(button.dataset.mode));
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = loginForm.querySelector('input[type="email"]').value.trim();
      const password = loginForm.querySelector('input[type="password"]').value.trim();
      const user = loadFromStorage(STORAGE_KEYS.user, null);

      if (!user || user.email !== email || user.password !== password) {
        alert('No matching account found. Please register first.');
        return;
      }

      redirectTo('index.html');
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = registerForm.querySelector('input[type="text"]').value.trim();
      const email = registerForm.querySelector('input[type="email"]')?.value.trim();
      const gender = registerForm.querySelector('input[name="gender"]:checked')?.value || 'Women';
      const password = 'default123';
      saveToStorage(STORAGE_KEYS.user, { name, email, gender, password });
      redirectTo('index.html');
    });
  }

  if (guestButton && guestModal && guestClose) {
    guestButton.addEventListener('click', () => {
      guestModal.classList.add('active');
    });

    guestClose.addEventListener('click', () => {
      guestModal.classList.remove('active');
    });

    guestModal.addEventListener('click', (event) => {
      if (event.target === guestModal) {
        guestModal.classList.remove('active');
      }
    });

    guestModal.querySelector('a.primary-btn')?.addEventListener('click', (event) => {
      event.preventDefault();
      const selectedGender = guestModal.querySelector('input[name="guest-gender"]:checked')?.value || 'Women';
      saveToStorage(STORAGE_KEYS.guestGender, selectedGender);
      redirectTo('index.html');
    });
  }

  setAuthMode('login');
}

function initHome() {
  const welcomeHeading = document.getElementById('welcome-heading');
  const user = loadFromStorage(STORAGE_KEYS.user, null);
  const guestGender = loadFromStorage(STORAGE_KEYS.guestGender, null);

  if (welcomeHeading) {
    const name = user?.name || 'Guest';
    const genderLabel = user?.gender || guestGender || 'Women';
    welcomeHeading.textContent = `Welcome back, ${name}!`;
    welcomeHeading.dataset.gender = genderLabel;
  }
}

function initMixMatch() {
  const gender = getGenderPreference();
  const topItems = getTopItems(gender);
  const bottomItems = getBottomItems(gender);
  const topButtons = Array.from(document.querySelectorAll('.carousel-section:first-of-type .chip'));
  const bottomButtons = Array.from(document.querySelectorAll('.carousel-section:last-of-type .chip'));
  const topCards = document.querySelectorAll('.carousel-section:first-of-type .product-card');
  const bottomCards = document.querySelectorAll('.carousel-section:last-of-type .product-card');
  const topPrev = document.querySelector('.carousel-section:first-of-type .icon-btn:first-of-type');
  const topNext = document.querySelector('.carousel-section:first-of-type .icon-btn:last-of-type');
  const bottomPrev = document.querySelector('.carousel-section:last-of-type .icon-btn:first-of-type');
  const bottomNext = document.querySelector('.carousel-section:last-of-type .icon-btn:last-of-type');

  let topIndex = 0;
  let bottomIndex = 0;

  function renderTop() {
    const activeFilter = topButtons.find((button) => button.classList.contains('active'))?.textContent.trim() || 'All';
    const filtered = topItems.filter((item) => activeFilter === 'All' || item.type === activeFilter);
    const safeIndex = filtered.length ? topIndex % filtered.length : 0;
    topIndex = safeIndex;
    topCards.forEach((card, idx) => {
      const item = filtered[(safeIndex + idx) % filtered.length];
      if (!item) return;
      card.querySelector('h3').textContent = item.name;
      card.querySelector('p').textContent = `${item.category} • ${item.price}`;
      card.querySelector('.product-media').style.backgroundImage = `url('${item.image}')`;
      card.querySelector('.product-media').style.backgroundSize = 'cover';
      card.querySelector('.product-media').style.backgroundPosition = 'center';
    });
  }

  function renderBottom() {
    const activeFilter = bottomButtons.find((button) => button.classList.contains('active'))?.textContent.trim() || 'All';
    const filtered = bottomItems.filter((item) => activeFilter === 'All' || item.type === activeFilter);
    const safeIndex = filtered.length ? bottomIndex % filtered.length : 0;
    bottomIndex = safeIndex;
    bottomCards.forEach((card, idx) => {
      const item = filtered[(safeIndex + idx) % filtered.length];
      if (!item) return;
      card.querySelector('h3').textContent = item.name;
      card.querySelector('p').textContent = `${item.category} • ${item.price}`;
      card.querySelector('.product-media').style.backgroundImage = `url('${item.image}')`;
      card.querySelector('.product-media').style.backgroundSize = 'cover';
      card.querySelector('.product-media').style.backgroundPosition = 'center';
    });
  }

  topButtons.forEach((button) => {
    button.addEventListener('click', () => {
      topButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      topIndex = 0;
      renderTop();
    });
  });

  bottomButtons.forEach((button) => {
    button.addEventListener('click', () => {
      bottomButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      bottomIndex = 0;
      renderBottom();
    });
  });

  topPrev?.addEventListener('click', () => {
    topIndex = (topIndex - 1 + topItems.length) % topItems.length;
    renderTop();
  });

  topNext?.addEventListener('click', () => {
    topIndex = (topIndex + 1) % topItems.length;
    renderTop();
  });

  bottomPrev?.addEventListener('click', () => {
    bottomIndex = (bottomIndex - 1 + bottomItems.length) % bottomItems.length;
    renderBottom();
  });

  bottomNext?.addEventListener('click', () => {
    bottomIndex = (bottomIndex + 1) % bottomItems.length;
    renderBottom();
  });

  renderTop();
  renderBottom();
}

function detectStyle(answers) {
  const score = {
    'Old Money': 0,
    Elegant: 0,
    Y2K: 0,
    Streetwear: 0,
    Minimalist: 0,
    Casual: 0,
  };

  const [q1, q2, q3, q4, q5, q6, q7] = answers;

  if (q1 === 'A') {
    score.Casual += 2;
    score.Streetwear += 1;
  }
  if (q1 === 'B') {
    score['Old Money'] += 2;
    score.Elegant += 1;
  }
  if (q1 === 'C') {
    score.Y2K += 2;
    score.Streetwear += 1;
  }
  if (q1 === 'D') {
    score.Minimalist += 2;
    score.Elegant += 1;
  }

  if (q2 === 'A') {
    score.Minimalist += 2;
    score['Old Money'] += 1;
  }
  if (q2 === 'B') {
    score['Old Money'] += 2;
  }
  if (q2 === 'C') {
    score.Y2K += 2;
  }
  if (q2 === 'D') {
    score.Casual += 1;
  }

  if (q3 === 'A') {
    score.Streetwear += 2;
    score.Y2K += 1;
  }
  if (q3 === 'B') {
    score.Casual += 2;
  }
  if (q3 === 'C') {
    score.Elegant += 2;
    score['Old Money'] += 1;
  }
  if (q3 === 'D') {
    score.Minimalist += 2;
  }

  if (q4 === 'A') {
    score.Streetwear += 2;
  }
  if (q4 === 'B') {
    score['Old Money'] += 2;
  }
  if (q4 === 'C') {
    score.Y2K += 2;
  }
  if (q4 === 'D') {
    score.Minimalist += 2;
  }
  if (q4 === 'E') {
    score.Casual += 2;
  }

  if (q5 === 'A') {
    score.Y2K += 3;
  }
  if (q5 === 'B') {
    score['Old Money'] += 3;
  }
  if (q5 === 'C') {
    score.Streetwear += 3;
  }
  if (q5 === 'D') {
    score.Minimalist += 2;
    score.Elegant += 1;
  }
  if (q5 === 'E') {
    score.Elegant += 3;
  }

  if (q6 === 'A') {
    score.Y2K += 2;
  }
  if (q6 === 'B') {
    score['Old Money'] += 2;
    score.Elegant += 1;
  }
  if (q6 === 'C') {
    score.Streetwear += 2;
  }
  if (q6 === 'D') {
    score.Minimalist += 2;
  }

  if (q7 === 'A') {
    score.Streetwear += 2;
  }
  if (q7 === 'B') {
    score['Old Money'] += 2;
  }
  if (q7 === 'C') {
    score.Y2K += 2;
  }
  if (q7 === 'D') {
    score.Elegant += 2;
  }
  if (q7 === 'E') {
    score.Minimalist += 2;
  }
  if (q7 === 'F') {
    score.Casual += 2;
  }

  const styles = ['Old Money', 'Elegant', 'Y2K', 'Streetwear', 'Minimalist', 'Casual'];
  return styles.reduce((bestStyle, style) => score[style] > score[bestStyle] ? style : bestStyle, 'Minimalist');
}

function getStyleDescription(style) {
  const descriptions = {
    'Old Money': 'Your result feels timeless, polished, and quietly luxurious.',
    Elegant: 'Your result feels refined, sophisticated, and softly elevated.',
    Y2K: 'Your result feels playful, trend-led, and full of personality.',
    Streetwear: 'Your result feels cool, urban, and effortlessly bold.',
    Minimalist: 'Your result feels clean, calm, and beautifully simple.',
    Casual: 'Your result feels easygoing, comfortable, and naturally relaxed.',
  };

  return descriptions[style] || 'Your result is a fresh, personal style blend.';
}

function initQuiz() {
  const quizForm = document.querySelector('.quiz-form');
  const modal = document.querySelector('.quiz-modal');
  const resultText = document.getElementById('quiz-result');
  const modalButtons = document.querySelectorAll('.quiz-modal [data-action]');
  const closeButton = document.querySelector('.quiz-close');

  if (!quizForm || !modal || !resultText) return;

  quizForm.querySelector('.quiz-submit')?.addEventListener('click', () => {
    const answers = [
      quizForm.querySelector('input[name="q1"]:checked')?.value || '',
      quizForm.querySelector('input[name="q2"]:checked')?.value || '',
      quizForm.querySelector('input[name="q3"]:checked')?.value || '',
      quizForm.querySelector('input[name="q4"]:checked')?.value || '',
      quizForm.querySelector('input[name="q5"]:checked')?.value || '',
      quizForm.querySelector('input[name="q6"]:checked')?.value || '',
      quizForm.querySelector('input[name="q7"]:checked')?.value || '',
    ];

    const detectedStyle = detectStyle(answers);
    resultText.innerHTML = `<strong>${detectedStyle}</strong><br>${getStyleDescription(detectedStyle)}`;
    modal.dataset.style = detectedStyle;
    modal.classList.add('active');
  });

  closeButton?.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('active');
  });

  modalButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      const style = modal.dataset.style || 'Casual';
      if (action === 'ok') {
        saveToStorage(STORAGE_KEYS.detectedStyle, style);
        redirectTo('head-to-toe.html');
      } else {
        modal.classList.remove('active');
      }
    });
  });
}

function initHeadToToe() {
  const gender = getGenderPreference();
  const styleSelect = document.getElementById('style-select');
  const grid = document.querySelector('.gallery-grid');
  const modal = document.querySelector('.breakdown-modal');
  const modalTitle = document.getElementById('breakdown-title');
  const breakdownModel = document.querySelector('.breakdown-model');
  const closeButton = document.querySelector('.breakdown-close');
  const savedStyle = loadFromStorage(STORAGE_KEYS.detectedStyle, null);

  const initialStyle = savedStyle || 'Casual';
  if (styleSelect) {
    styleSelect.value = initialStyle;
  }

  function setModalContent(item) {
    if (!modal || !modalTitle || !breakdownModel) return;

    modalTitle.textContent = item.title;
    const imagePath = resolveImagePath(item.image, gender);
    breakdownModel.style.backgroundImage = `url('${encodeURI(imagePath)}')`;
    breakdownModel.style.backgroundSize = 'cover';
    breakdownModel.style.backgroundPosition = 'center center';
  }

  function renderOutfits(style) {
    const items = getOutfitItems(style, gender);
    if (!grid) return;
    grid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'outfit-card';
      const imagePath = resolveImagePath(item.image, gender);
      card.innerHTML = `
        <div class="outfit-media" style="background-image:url('${encodeURI(imagePath)}');background-size:cover;background-position:center center"></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => {
        setModalContent(item);
        if (modal) {
          modal.classList.add('active');
        }
      });
      grid.appendChild(card);
    });
  }

  styleSelect?.addEventListener('change', (event) => {
    renderOutfits(event.target.value);
  });

  closeButton?.addEventListener('click', () => modal?.classList.remove('active'));
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('active');
  });

  renderOutfits(initialStyle);
}

function initOccasionFilter() {
  const gender = getGenderPreference();
  const buttons = Array.from(document.querySelectorAll('.occasion-row .chip'));
  const grid = document.querySelector('.occasion-grid');
  const previewBackdrop = document.querySelector('.image-preview-backdrop');
  const previewClose = document.querySelector('.preview-close');
  const previewImage = document.querySelector('.preview-image');
  const savedOccasion = loadFromStorage(STORAGE_KEYS.selectedOccasion, 'Office');

  if (!buttons.length || !grid) return;

  function setActiveOccasion(occasion) {
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.occasion === occasion);
    });
  }

  function closePreview() {
    if (!previewBackdrop) return;
    previewBackdrop.classList.remove('active');
  }

  function openPreview(src, alt = '') {
    if (!previewBackdrop || !previewImage) return;
    previewImage.src = src;
    previewImage.alt = alt;
    previewBackdrop.classList.add('active');
  }

  function renderOccasion(occasion) {
    const items = getOccasionItems(occasion, gender);
    grid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'outfit-card';
      const imagePath = resolveImagePath(item.image, gender);
      card.innerHTML = `
        <div class="outfit-media" style="background-image:url('${encodeURI(imagePath)}');background-size:cover;background-position:center"></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => openPreview(imagePath, item.title));
      grid.appendChild(card);
    });
  }

  buttons.forEach((button) => {
    const occasion = button.dataset.occasion || button.textContent.trim();
    button.addEventListener('click', () => {
      setActiveOccasion(occasion);
      saveToStorage(STORAGE_KEYS.selectedOccasion, occasion);
      renderOccasion(occasion);
    });
  });

  previewClose?.addEventListener('click', closePreview);
  previewBackdrop?.addEventListener('click', (event) => {
    if (event.target === previewBackdrop) closePreview();
  });

  setActiveOccasion(savedOccasion);
  renderOccasion(savedOccasion);
}

function init() {
  initNavigation();
  if (document.querySelector('.auth-shell')) initAuth();
  if (document.getElementById('welcome-heading')) initHome();
  if (document.querySelector('.carousel-section')) initMixMatch();
  if (document.querySelector('.quiz-form')) initQuiz();
  if (document.querySelector('.gallery-grid')) initHeadToToe();
  if (document.querySelector('.occasion-row')) initOccasionFilter();
}

document.addEventListener('DOMContentLoaded', init);
