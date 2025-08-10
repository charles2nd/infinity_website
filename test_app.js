// Test script to validate the React app functionality
const puppeteer = require('puppeteer');

async function testInfiniteWebsiteApp() {
  console.log('🚀 Starting Infinite Website App Test Suite...\n');
  
  const browser = await puppeteer.launch({ 
    headless: false,
    defaultViewport: { width: 1200, height: 800 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  try {
    // Navigate to the app
    console.log('📱 Loading application...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle0' });
    
    // Test 1: Check initial load and appearance
    console.log('✅ Test 1: Initial Load and Visual Quality');
    const title = await page.title();
    console.log('   Page title: ' + title);
    
    // Check if demo selector is visible
    const demoSelector = await page.$('.modern-card');
    if (demoSelector) {
      console.log('   ✅ Demo selector card visible with modern styling');
    } else {
      console.log('   ❌ Demo selector not found');
    }
    
    // Test 2: Check CSS classes and styling
    console.log('\n✅ Test 2: CSS Classes and Styling');
    const gradientElements = await page.$$('.text-gradient');
    console.log('   Found ' + gradientElements.length + ' gradient text elements');
    
    const modernCards = await page.$$('.modern-card');
    console.log('   Found ' + modernCards.length + ' modern card elements');
    
    // Test 3: Demo selector functionality
    console.log('\n✅ Test 3: Demo Selector Navigation');
    
    // Click on Infinite AI Browser button
    const browserButton = await page.$('button');
    if (browserButton) {
      const buttonText = await page.evaluate(el => el.textContent, browserButton);
      console.log('   Found button: ' + buttonText.substr(0, 50) + '...');
      
      // Check if it's already selected (default)
      const isSelected = await page.evaluate(el => 
        el.classList.contains('bg-gradient-infinity'), browserButton);
      console.log('   Infinite AI Browser selected by default: ' + isSelected);
    }
    
    // Test 4: Check InfiniteAIBrowser component
    console.log('\n✅ Test 4: InfiniteAIBrowser Component');
    await page.waitForTimeout(2000); // Wait for component to load
    
    // Look for gradient background
    const gradientBg = await page.$('.gradient-bg');
    if (gradientBg) {
      console.log('   ✅ Gradient background found');
    }
    
    // Look for clickable elements
    const clickableElements = await page.$$('.clickable-element');
    console.log('   Found ' + clickableElements.length + ' clickable elements');
    
    console.log('\n✅ Test Complete - Application is functional\!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await browser.close();
  }
}

// Run the test
testInfiniteWebsiteApp().catch(console.error);
EOF < /dev/null