import * as https from 'https';
import * as fs from 'fs';

const docs = {
  getting_started: 'https://docs.google.com/document/d/1tnh6mQBiStRcTpZwViC_Dojw9mTyuvF_pi0r45orfAM/export?format=txt',
  cart_drawer: 'https://docs.google.com/document/d/1j18B1Gr5XaVOegNAUL4OlDDl0nUUKP2yFnFJI_JTp7E/export?format=txt',
  blocks: 'https://docs.google.com/document/d/19hWvkk3Z_UOo7uDY6uWMlo2MyoOA4eT65OsA7W_jJQY/export?format=txt',
  pricing: 'https://docs.google.com/document/d/1eXuVfaU0eXuwdREP1xPd7NwgyflZqFE9wfiHDNftSS4/export?format=txt',
  merchant_queries: 'https://docs.google.com/document/d/1Kx1HIGhYwQ8CRKsaYwUDC4F7V2oNk189JwJ0KAzpIHw/export?format=txt',
  how_grows: 'https://docs.google.com/document/d/1A4GX58G5fYi8RjT2nX_oN6iTpkApBM4L8NSPyEIJP7k/export?format=txt',
  version_configs: 'https://docs.google.com/document/d/1hmKhW6GD4fcFt-Xjf-embYVl3gXyP7iPSieZhhef6oE/export?format=txt'
};

function fetchUrl(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      if (response.statusCode && response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // Follow redirect
        fetchUrl(response.headers.location).then(resolve).catch(reject);
        return;
      }
      
      if (response.statusCode && response.statusCode >= 400) {
        reject(new Error(`Failed to load ${url}: ${response.statusCode}`));
        return;
      }

      let data = '';
      response.on('data', (chunk) => {
        data += chunk;
      });
      response.on('end', () => {
        resolve(data);
      });
    });
    request.on('error', (err) => {
      reject(err);
    });
  });
}

async function run() {
  let output = '';
  for (const [key, value] of Object.entries(docs)) {
    try {
      console.log(`Fetching ${key}...`);
      const text = await fetchUrl(value);
      output += `\n\n========================================\nDOCUMENT: ${key.toUpperCase()}\n========================================\n\n${text}`;
    } catch (err: any) {
      console.error(`Error fetching ${key}:`, err.message);
      output += `\n\n========================================\nDOCUMENT: ${key.toUpperCase()} (FAILED)\n========================================\n\nError: ${err.message}`;
    }
  }
  fs.writeFileSync('docs-content.txt', output);
  console.log('Finished writing to docs-content.txt');
}

run();
