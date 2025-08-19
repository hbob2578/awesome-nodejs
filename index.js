const fs = require('fs');
const path = require('path');

/**
 * Parse the awesome-nodejs README.md file and extract structured data
 * @returns {Object} Structured data from the awesome list
 */
function parseAwesomeList() {
  const readmePath = path.join(__dirname, 'readme.md');
  const content = fs.readFileSync(readmePath, 'utf-8');
  
  const data = {
    title: 'Awesome Node.js',
    description: 'A curated list of delightful Node.js packages and resources',
    official: [],
    packages: {},
    packageManager: [],
    resources: {},
    relatedLists: []
  };
  
  const lines = content.split('\n');
  let currentSection = null;
  let currentSubsection = null;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // Main sections
    if (trimmed === '## Official') {
      currentSection = 'official';
      currentSubsection = null;
    } else if (trimmed === '## Packages') {
      currentSection = 'packages';
      currentSubsection = null;
    } else if (trimmed === '## Package Manager') {
      currentSection = 'packageManager';
      currentSubsection = null;
    } else if (trimmed === '## Resources') {
      currentSection = 'resources';
      currentSubsection = null;
    } else if (trimmed === '## Related lists') {
      currentSection = 'relatedLists';
      currentSubsection = null;
    }
    
    // Subsections (### headers)
    else if (trimmed.startsWith('### ') && currentSection) {
      currentSubsection = trimmed.substring(4);
      if (currentSection === 'packages' && !data.packages[currentSubsection]) {
        data.packages[currentSubsection] = [];
      }
      if (currentSection === 'resources' && !data.resources[currentSubsection]) {
        data.resources[currentSubsection] = [];
      }
    }
    
    // Extract items (- [name](link) - description)
    else if (trimmed.startsWith('- [')) {
      const match = trimmed.match(/^- \[([^\]]+)\]\(([^)]+)\)(?: - (.+))?$/);
      if (match) {
        const [, name, url, description = ''] = match;
        const item = { name, url, description };
        
        if (currentSection === 'official') {
          data.official.push(item);
        } else if (currentSection === 'packageManager') {
          data.packageManager.push(item);
        } else if (currentSection === 'relatedLists') {
          data.relatedLists.push(item);
        } else if (currentSection === 'packages' && currentSubsection) {
          data.packages[currentSubsection].push(item);
        } else if (currentSection === 'resources' && currentSubsection) {
          data.resources[currentSubsection].push(item);
        }
      }
    }
  }
  
  return data;
}

/**
 * Get all items from a specific category
 * @param {string} category - Category name (e.g., 'packages', 'resources')
 * @param {string} [subcategory] - Subcategory name (optional)
 * @returns {Array} Items in the category/subcategory
 */
function getCategory(category, subcategory = null) {
  const data = parseAwesomeList();
  
  if (subcategory) {
    return data[category]?.[subcategory] || [];
  }
  
  return data[category] || [];
}

/**
 * Search for items by name or description
 * @param {string} query - Search query
 * @returns {Array} Matching items with their categories
 */
function search(query) {
  const data = parseAwesomeList();
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  // Search in packages
  Object.entries(data.packages).forEach(([category, items]) => {
    items.forEach(item => {
      if (item.name.toLowerCase().includes(lowerQuery) || 
          item.description.toLowerCase().includes(lowerQuery)) {
        results.push({ ...item, category: `packages/${category}` });
      }
    });
  });
  
  // Search in resources
  Object.entries(data.resources).forEach(([category, items]) => {
    items.forEach(item => {
      if (item.name.toLowerCase().includes(lowerQuery) || 
          item.description.toLowerCase().includes(lowerQuery)) {
        results.push({ ...item, category: `resources/${category}` });
      }
    });
  });
  
  // Search in other sections
  ['official', 'packageManager', 'relatedLists'].forEach(section => {
    data[section].forEach(item => {
      if (item.name.toLowerCase().includes(lowerQuery) || 
          item.description.toLowerCase().includes(lowerQuery)) {
        results.push({ ...item, category: section });
      }
    });
  });
  
  return results;
}

/**
 * Get random items from the list
 * @param {number} count - Number of random items to return
 * @returns {Array} Random items with their categories
 */
function random(count = 5) {
  const data = parseAwesomeList();
  const allItems = [];
  
  // Collect all items
  Object.entries(data.packages).forEach(([category, items]) => {
    items.forEach(item => {
      allItems.push({ ...item, category: `packages/${category}` });
    });
  });
  
  Object.entries(data.resources).forEach(([category, items]) => {
    items.forEach(item => {
      allItems.push({ ...item, category: `resources/${category}` });
    });
  });
  
  // Shuffle and return
  const shuffled = allItems.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

module.exports = {
  parseAwesomeList,
  getCategory,
  search,
  random,
  // Convenience exports
  get data() { return parseAwesomeList(); },
  get packages() { return parseAwesomeList().packages; },
  get resources() { return parseAwesomeList().resources; },
  get official() { return parseAwesomeList().official; },
  get packageManager() { return parseAwesomeList().packageManager; },
  get relatedLists() { return parseAwesomeList().relatedLists; }
};