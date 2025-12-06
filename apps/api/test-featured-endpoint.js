async function testFeaturedEndpoint() {
  try {
    console.log('Testing featured blogs endpoint...');
    
    const response = await fetch('http://127.0.0.1:8787/api/v1/content/blogs/featured');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
    
    if (data.success) {
      console.log('✅ Featured blogs endpoint is working!');
      console.log(`Returned ${data.data.length} featured blogs`);
    } else {
      console.log('❌ Endpoint returned success: false');
      console.log('Message:', data.message);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testFeaturedEndpoint();