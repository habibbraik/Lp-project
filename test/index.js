const express = require('express');
const app = express();
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const FormData = require('form-data');

// async function transcribeAudio(apiKey, filePath) {
//   const url = 'https://api.elevenlabs.io/v1/speech-to-text';

//   // Create a FormData instance and append the file and required fields.
//   const form = new FormData();
//   form.append('file', fs.createReadStream(filePath)); // Upload the file stream
//   form.append('model_id', 'scribe_v1');               // Required model identifier
//   form.append('language', 'ar-DZ');                   // Required language (adjust as needed)
//   form.append('sample_rate', '16000');                // Audio sample rate (as a string)
//   form.append('format', 'aac');                       // Audio format (adjust if needed)

//   try {
//     const response = await axios.post(url, form, {
//       headers: {
//         ...form.getHeaders(),            // Let form-data set Content-Type with boundary
//         'xi-api-key': apiKey,            // Use correct header for your API key
//       },
//     });
//     console.log('Transcription:', response.data.text);
//   } catch (error) {
//     console.error('Error transcribing audio:',
//       error.response ? error.response.data : error.message);
//   }
// }

// // Example usage
// const apiKey = 'sk_5b51722ab304847896c72d12055a6c5f0f6e9a134e2afc63'; // Replace with your API key
// const audioFilePath = path.join(__dirname, 'Feb 18, 10.18 AM_(3).aac');
// transcribeAudio(apiKey, audioFilePath);













async function cloneVoice(apiKey, voiceName, audioFilePath) {
  const url = 'https://api.elevenlabs.io/v1/voices/add';

  // Prepare the form data
  const formData = new FormData();
  formData.append('name', voiceName);
  formData.append('files', fs.createReadStream(audioFilePath));

  try {
    const response = await axios.post(url, formData, {
      headers: {
        ...formData.getHeaders(),
        'xi-api-key': apiKey,
      },
    });
    console.log('Voice cloned successfully:', response.data);

    // Extract the voice ID from the response.
    // Depending on the API, this might be in response.data.voice_id or response.data.id.
    const voiceId = response.data.voice_id || response.data.id;
    console.log('Cloned Voice ID:', voiceId);
    return voiceId;
  } catch (error) {
    console.error('Error cloning voice:', error.response ? error.response.data : error.message);
    return null;
  }
}


const apiKey = 'sk_5b51722ab304847896c72d12055a6c5f0f6e9a134e2afc63';
const voiceName = 'habib';
const audioFilePath = path.join(__dirname, 'Feb 18, 10.18 AM_(3).aac');

cloneVoice(apiKey, voiceName, audioFilePath).then((voiceId) => {
  if (voiceId) {
    const text = 'Hello, this is a test of my cloned voice.';
    const outputFilePath = path.join(__dirname, 'output_audio.mp3');
    textToSpeech(apiKey, voiceId, text, outputFilePath);
  } else {
    console.error('Failed to clone voice, cannot proceed to text-to-speech.');
  }
});


// Start Express server (if needed)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
