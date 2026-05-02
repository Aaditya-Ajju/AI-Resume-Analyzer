require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function testOpenAI() {
  try {
    console.log('Testing OpenAI connection...');
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: 'Respond with "OpenAI is working correctly" in JSON format like {"status": "OpenAI is working correctly"}'
        }
      ],
      max_tokens: 50
    });

    const response = completion.choices[0].message.content;
    console.log('✅ OpenAI Response:', response);
    
    // Try to parse as JSON
    const jsonResponse = JSON.parse(response);
    console.log('✅ Parsed JSON:', jsonResponse);
    
  } catch (error) {
    console.error('❌ Error testing OpenAI:', error.message);
    if (error.status === 401) {
      console.error('Please check your OPENAI_API_KEY in .env file');
    }
  }
}

testOpenAI();
