// Main entry for meta-ads-api plugin
// This file can be expanded to handle OAuth, token refresh, and helper wrappers.

const fetch = require('node-fetch');
const baseUrl = 'https://graph.facebook.com';

// Example: create a campaign
async function createCampaign(token, adAccountId, payload) {
  const url = `${baseUrl}/${adAccountId}/campaigns`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  return res.json();
}

module.exports = { createCampaign };
