const https = require('https');
https.get('https://shopkhuongleo.net/tai-khoan-v2/random-trai-nghiem', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    // Basic regex extraction of items
    const matches = [...data.matchAll(/MS:\s*(#?\d+)/gi)];
    console.log('MS Codes:', matches.slice(0, 10).map(m => m[1]));

    const prices = [...data.matchAll(/([\d\.]+) đ/gi)];
    console.log('Prices:', prices.slice(0, 10).map(m => m[1]));
    
    // We can also extract images
    const images = [...data.matchAll(/<img[^>]*src=[\"']([^\"']+)[\"'][^>]*>/gi)];
    console.log('Images:', images.filter(m => m[1].includes('uploads')).slice(0, 10).map(m => m[1]));
  });
}).on('error', console.error);
