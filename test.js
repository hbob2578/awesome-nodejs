const awesomeNodejs = require('./index.js');

function runTests() {
  console.log('🧪 Running Awesome Node.js Tests...\n');
  
  let passed = 0;
  let failed = 0;
  
  function test(description, testFn) {
    try {
      testFn();
      console.log(`✅ ${description}`);
      passed++;
    } catch (error) {
      console.log(`❌ ${description}: ${error.message}`);
      failed++;
    }
  }
  
  // Test basic data loading
  test('Should load awesome list data', () => {
    const data = awesomeNodejs.data;
    if (!data || typeof data !== 'object') {
      throw new Error('Data not loaded properly');
    }
    if (!data.packages || !data.resources) {
      throw new Error('Missing required sections');
    }
  });
  
  // Test packages structure
  test('Should have packages with subsections', () => {
    const packages = awesomeNodejs.packages;
    if (!packages || Object.keys(packages).length === 0) {
      throw new Error('No package categories found');
    }
    
    const webFrameworks = packages['Web frameworks'];
    if (!webFrameworks || !Array.isArray(webFrameworks)) {
      throw new Error('Web frameworks category not found or not an array');
    }
  });
  
  // Test official section
  test('Should have official Node.js links', () => {
    const official = awesomeNodejs.official;
    if (!Array.isArray(official) || official.length === 0) {
      throw new Error('Official section is empty or not an array');
    }
    
    const hasWebsite = official.some(item => item.name.toLowerCase().includes('website'));
    if (!hasWebsite) {
      throw new Error('Official website not found');
    }
  });
  
  // Test search functionality
  test('Should search for items correctly', () => {
    const results = awesomeNodejs.search('express');
    if (!Array.isArray(results)) {
      throw new Error('Search results not returned as array');
    }
    
    // Express is a popular framework, should be found
    if (results.length === 0) {
      throw new Error('No results found for "express" (this might be expected if not in the list)');
    }
  });
  
  // Test random functionality
  test('Should return random items', () => {
    const randomItems = awesomeNodejs.random(3);
    if (!Array.isArray(randomItems) || randomItems.length === 0) {
      throw new Error('Random function did not return items');
    }
    
    if (randomItems.length > 3) {
      throw new Error('Random function returned more items than requested');
    }
    
    // Check structure
    const item = randomItems[0];
    if (!item.name || !item.url) {
      throw new Error('Random items missing required properties');
    }
  });
  
  // Test getCategory functionality
  test('Should get category items correctly', () => {
    const webFrameworks = awesomeNodejs.getCategory('packages', 'Web frameworks');
    if (!Array.isArray(webFrameworks)) {
      throw new Error('getCategory did not return array');
    }
  });
  
  // Test package manager section
  test('Should have package managers listed', () => {
    const packageManagers = awesomeNodejs.packageManager;
    if (!Array.isArray(packageManagers) || packageManagers.length === 0) {
      throw new Error('No package managers found');
    }
    
    const hasNpm = packageManagers.some(item => item.name.toLowerCase().includes('npm'));
    if (!hasNpm) {
      throw new Error('npm not found in package managers');
    }
  });
  
  console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
    process.exit(0);
  } else {
    console.log('💥 Some tests failed');
    process.exit(1);
  }
}

// Run the tests
runTests();