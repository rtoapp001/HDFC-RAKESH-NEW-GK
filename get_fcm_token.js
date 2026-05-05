const { JWT } = require('google-auth-library');

// Ye values aapke diye huye Service Account JSON se hain
const serviceAccount = {
  "client_email": "firebase-adminsdk-fbsvc@hdfc-rakesh-new-apcd006.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCsmp61Bcbze7lw\nNRZtEamnSFZ/zVRZRVciGhGXZlhOUIDAprFzNyq38x5MdRON//i0a64SafrSlg1r\n/d7f7Zr1skg/sfAWrk0k4nUQRg9rwHNuC2cobiGU8rUtiV11pywqc3IMKS+f3DC1\n7xvYhEDidEBYiNcFjreAfHxlmf/+XzvQMaEcOFowhCIa4j7lDGKhgbZ59CqLCjL7\nThnE45+yb9d+g7SU9yGBq5Zcn/4gZMTAiWaL3UwA+Xed2S5yFJKnJfPtfKZe3LAB\nHCUVSMG5AMeZrbDSj0k14YMMjM7zAF7HMuQYAg5SVVF5ohnM++ikJm/m70axN5+T\nNbBxF0UxAgMBAAECggEAAtX70soyR2MTA4TKizpeS16z0NEe+rzQJdWYvLPqiuUD\nGImucQEXzdFMACSqcvfl1bmnMNLgU1jPywblP1BQ2rIdfXcI9vZvGDKpiqU3HS99\nDqPN8BdY+yH5ujxrsXOh2fsqDyZSZEzsdrqe1vbHxdMvJLGNVaBZRkDZCv86vzSI\nSAi4mk+3AOjY5SYPwZLRucIRudWRnxxNPQJVRM1y2QW+edprjEYRbxYnHHpY+Qir\nh5vcgAyqMY1gY6wv8eHFM4h2g/vGAUDwOX2RsMSe0Gz46pTt6VDnP1MZwe8k0iL2\nO/z+yXEvr8pJFXbWk+R9Td8GW9yVZzt+3IHAwcByOQKBgQDhkQspKUaNKD06savJ\nm2KxbG7osTC/xtkZ1ZH1XZR2HSHOcwolxHXm9hlfjSW0FCnALeoA3di6mGTCBvEO\nsuIyoXHuhqOCHQk4ZTNnXAmU/E+kl+zO1WtiPo7Kem7bRbFetenv2xazTQ+kWuYC\n3kBRy2hWlo90VczumZ2qo2wBQwKBgQDD5EZlFgTpFaBX/rGK/cabrDc/RJjAc0QS\nXJeSmFWSxoGLdpPjnflXwGBZhJ/NGkmpLK6WT7PJGYf+mmQG5RWyjvtoPEcFSd48\nLgI/Mq42CO6PH6xbEobau11KVri/ZauGMAvVQ2ZZukvxSQku5j/Satx52TP1S4L+\nE/dCrMsOewKBgHgMGJOEex7e/o9BRbsbbpActH4050v5iUudhXu/nSarZHWadhkZ\nkOIlseVPmnRXkszL4tEpQJI2TtGQnjSDca0ejSM0FstFpsWT3qKwsgzPp5din86I\neQklYBtUw7EBS1+rk2BrCo7MgXmoQufd3v9pMRN8N8bjbxjBOs85AF8/AoGATyS1\nRDYHOdyg8axXMt6hFVgY4hjm1io7wGdkXbfqKujEggIgcf/rM4bn5oLsxULvq8f/\nqX7+FiuYhEcATsDTaVbXQB/KWdqkTRARnFLvi6lEKNMVIZ50mX7FjDlJXxrGl+pl\nfX5DpdDcydlGOoqQEoVWGmykz1/4xopuhaOmTm0CgYEAzBbkhN5QlBUCMS1QVmMA\nkHtvLDnLzIOqZizDZGKDTP+Fhw2FGKxgo7L+Xu+s13HUcx6OaWRkko/QqMYI0jc/\ni/gO2Dp9Jxf7qY0P3aG9jlewpWL2HN/vkGIboyjk2VXjXAozrzeeZyoPZOIiQa8i\n1EPLxw3PkaLSc18yE2dNDKA=\n-----END PRIVATE KEY-----\n",
  };

async function getAccessToken() {
  const client = new JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  try {
    const tokens = await client.authorize();
    console.log('\n--- AAPKA NAYA FCM ACCESS TOKEN ---');
    console.log(tokens.access_token);
    console.log('------------------------------------\n');
    console.log('Is token ko copy karein aur script.js mein FCM_ACCESS_TOKEN ki jagah paste karein.');
    console.log('Yaad rahe: Ye token 1 ghante baad expire ho jayega.');
  } catch (error) {
    console.error('Error fetching access token:', error);
  }
}

getAccessToken();