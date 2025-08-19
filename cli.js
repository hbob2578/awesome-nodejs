#!/usr/bin/env node

const awesomeNodejs = require('./index.js');

function showHelp() {
  console.log(`
Awesome Node.js CLI

Usage:
  awesome-nodejs [command] [options]

Commands:
  list [category] [subcategory]  List items from a category
  search <query>                 Search for packages/resources
  random [count]                 Show random items (default: 5)
  categories                     Show all available categories
  help                          Show this help message

Examples:
  awesome-nodejs list packages "Web frameworks"
  awesome-nodejs search express
  awesome-nodejs random 3
  awesome-nodejs categories
`);
}

function showCategories() {
  const data = awesomeNodejs.data;
  
  console.log('\n📦 Available Package Categories:');
  Object.keys(data.packages).forEach(category => {
    console.log(`  - ${category} (${data.packages[category].length} items)`);
  });
  
  console.log('\n📚 Available Resource Categories:');
  Object.keys(data.resources).forEach(category => {
    console.log(`  - ${category} (${data.resources[category].length} items)`);
  });
  
  console.log('\n🏢 Other Sections:');
  console.log(`  - official (${data.official.length} items)`);
  console.log(`  - packageManager (${data.packageManager.length} items)`);
  console.log(`  - relatedLists (${data.relatedLists.length} items)`);
}

function formatItem(item, category = null) {
  const categoryStr = category ? ` [${category}]` : '';
  return `  🔸 ${item.name}${categoryStr}
     ${item.url}
     ${item.description}`;
}

function listItems(category, subcategory) {
  const data = awesomeNodejs.data;
  
  if (!category) {
    console.log('\n🚀 Awesome Node.js - All Categories\n');
    showCategories();
    return;
  }
  
  let items = [];
  let title = '';
  
  if (category === 'packages') {
    if (!subcategory) {
      console.log('\n📦 Package Categories:\n');
      Object.keys(data.packages).forEach(cat => {
        console.log(`  ${cat} (${data.packages[cat].length} items)`);
      });
      return;
    }
    items = data.packages[subcategory] || [];
    title = `📦 Packages > ${subcategory}`;
  } else if (category === 'resources') {
    if (!subcategory) {
      console.log('\n📚 Resource Categories:\n');
      Object.keys(data.resources).forEach(cat => {
        console.log(`  ${cat} (${data.resources[cat].length} items)`);
      });
      return;
    }
    items = data.resources[subcategory] || [];
    title = `📚 Resources > ${subcategory}`;
  } else {
    items = data[category] || [];
    title = `🔹 ${category.charAt(0).toUpperCase() + category.slice(1)}`;
  }
  
  if (items.length === 0) {
    console.log(`\n❌ No items found in category "${category}" ${subcategory ? `> "${subcategory}"` : ''}`);
    return;
  }
  
  console.log(`\n${title} (${items.length} items)\n`);
  items.forEach(item => {
    console.log(formatItem(item));
    console.log('');
  });
}

function searchItems(query) {
  if (!query) {
    console.log('❌ Please provide a search query');
    return;
  }
  
  console.log(`\n🔍 Searching for "${query}"...\n`);
  const results = awesomeNodejs.search(query);
  
  if (results.length === 0) {
    console.log('❌ No results found');
    return;
  }
  
  console.log(`Found ${results.length} results:\n`);
  results.forEach(item => {
    console.log(formatItem(item, item.category));
    console.log('');
  });
}

function showRandom(count = 5) {
  console.log(`\n🎲 ${count} Random Awesome Items:\n`);
  const items = awesomeNodejs.random(count);
  
  items.forEach(item => {
    console.log(formatItem(item, item.category));
    console.log('');
  });
}

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'list':
    listItems(args[1], args[2]);
    break;
  case 'search':
    searchItems(args[1]);
    break;
  case 'random':
    showRandom(parseInt(args[1]) || 5);
    break;
  case 'categories':
    showCategories();
    break;
  case 'help':
  case '--help':
  case '-h':
    showHelp();
    break;
  default:
    if (command) {
      console.log(`❌ Unknown command: ${command}`);
    }
    console.log('\n🚀 Welcome to Awesome Node.js!');
    console.log('\nThis is a curated list of delightful Node.js packages and resources.');
    console.log('Use "awesome-nodejs help" to see available commands.');
    
    // Show a quick preview
    console.log('\n✨ Here are 3 random awesome items to get you started:\n');
    showRandom(3);
    break;
}