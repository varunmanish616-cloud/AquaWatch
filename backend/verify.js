/**
 * Integration verification script for AquaWatch API
 * Runs a smoke test of all main backend features.
 */
const axios = require('axios');
const mongoose = require('mongoose');
require('dotenv').config();

const PORT = process.env.PORT || 5000;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function runTests() {
  console.log('--- Starting AquaWatch Backend Integration Tests ---');
  
  const testEmailCitizen = `citizen-${Date.now()}@test.com`;
  const testEmailOfficer = `officer-${Date.now()}@test.com`;
  const testPassword = 'password123';
  
  let citizenToken = '';
  let officerToken = '';
  let testComplaintId = '';

  try {
    // 1. Register test Citizen
    console.log('\n[TEST 1] Registering citizen...');
    const regCitRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      name: 'Test Citizen',
      email: testEmailCitizen,
      password: testPassword,
      role: 'citizen'
    });
    if (regCitRes.data.success && regCitRes.data.data.role === 'citizen') {
      console.log('✔ Citizen registered successfully.');
      citizenToken = regCitRes.data.data.token;
    } else {
      throw new Error('Citizen registration response invalid');
    }

    // 2. Register test Officer
    console.log('\n[TEST 2] Registering officer...');
    const regOffRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      name: 'Test Officer',
      email: testEmailOfficer,
      password: testPassword,
      role: 'officer'
    });
    if (regOffRes.data.success && regOffRes.data.data.role === 'officer') {
      console.log('✔ Officer registered successfully.');
      officerToken = regOffRes.data.data.token;
    } else {
      throw new Error('Officer registration response invalid');
    }

    // 3. Login Citizen
    console.log('\n[TEST 3] Logging in citizen...');
    const loginCitRes = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: testEmailCitizen,
      password: testPassword
    });
    if (loginCitRes.data.success && loginCitRes.data.data.token) {
      console.log('✔ Citizen login successful.');
    } else {
      throw new Error('Citizen login failed');
    }

    // 4. Submit Complaint (Citizen)
    console.log('\n[TEST 4] Submitting complaint as citizen...');
    const submitRes = await axios.post(
      `${BASE_URL}/api/complaints`,
      {
        title: 'Dirty Water Pipeline Leakage',
        description: 'Large leakage causing contaminated yellow water near ward office.',
        issueType: 'Contaminated Water',
        location: 'Zone 4, Street 12'
      },
      {
        headers: { Authorization: `Bearer ${citizenToken}` }
      }
    );
    if (submitRes.data.success && submitRes.data.data._id) {
      testComplaintId = submitRes.data.data._id;
      console.log(`✔ Complaint filed successfully. ID: ${testComplaintId}`);
    } else {
      throw new Error('Complaint submission failed');
    }

    // 5. Get Citizen Complaints
    console.log('\n[TEST 5] Fetching login citizen complaints...');
    const myRes = await axios.get(`${BASE_URL}/api/complaints/my`, {
      headers: { Authorization: `Bearer ${citizenToken}` }
    });
    if (myRes.data.success && myRes.data.count > 0) {
      console.log(`✔ Successfully fetched citizen complaints. Count: ${myRes.data.count}`);
    } else {
      throw new Error('Failed to fetch citizen complaints');
    }

    // 6. Get Metrics Stats (Officer)
    console.log('\n[TEST 6] Fetching complaints metrics/stats as officer...');
    const statsRes = await axios.get(`${BASE_URL}/api/complaints/stats`, {
      headers: { Authorization: `Bearer ${officerToken}` }
    });
    if (statsRes.data.success && statsRes.data.data.total > 0) {
      console.log(`✔ Stats fetched. Total: ${statsRes.data.data.total}, Pending: ${statsRes.data.data.pending}`);
    } else {
      throw new Error('Failed to retrieve complaints stats');
    }

    // 7. Get All Complaints with location filter (Officer)
    console.log('\n[TEST 7] Fetching all complaints as officer (Search parameter: "Zone")...');
    const allRes = await axios.get(`${BASE_URL}/api/complaints`, {
      params: { location: 'Zone' },
      headers: { Authorization: `Bearer ${officerToken}` }
    });
    if (allRes.data.success && allRes.data.count > 0) {
      console.log(`✔ Filter search successful. Found ${allRes.data.count} items.`);
    } else {
      throw new Error('Failed to filter complaints list');
    }

    // 8. Update Complaint Status & Remarks (Officer)
    console.log('\n[TEST 8] Modifying complaint status and remarks...');
    const updateRes = await axios.put(
      `${BASE_URL}/api/complaints/${testComplaintId}`,
      {
        status: 'In Progress',
        remarks: 'We have dispatched the local plumbing team to inspect Street 12.'
      },
      {
        headers: { Authorization: `Bearer ${officerToken}` }
      }
    );
    if (updateRes.data.success && updateRes.data.data.status === 'In Progress') {
      console.log('✔ Updated complaint details correctly.');
      console.log(`  New Status: ${updateRes.data.data.status}`);
      console.log(`  Remarks: "${updateRes.data.data.remarks}"`);
    } else {
      throw new Error('Resolution status update failed');
    }

    // 9. Delete Complaint (Officer)
    console.log('\n[TEST 9] Deleting complaint...');
    const delRes = await axios.delete(`${BASE_URL}/api/complaints/${testComplaintId}`, {
      headers: { Authorization: `Bearer ${officerToken}` }
    });
    if (delRes.data.success) {
      console.log('✔ Complaint deleted successfully.');
    } else {
      throw new Error('Failed to delete complaint');
    }

    console.log('\n=============================================');
    console.log('🔥 ALL BACKEND INTEGRATION TESTS PASSED SUCCESSFULLY! 🔥');
    console.log('=============================================\n');
    process.exit(0);

  } catch (err) {
    console.error('\n❌ TEST SUITE FAILURE:');
    console.error(err.response?.data || err.message);
    process.exit(1);
  }
}

// Introduce slight delay to allow server startup if needed
setTimeout(runTests, 1000);
