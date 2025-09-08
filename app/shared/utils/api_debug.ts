// src/shared/utils/apiDebug.ts
export const debugResponse = async (response: Response) => {
  console.log('Response status:', response.status);
  console.log('Response headers:');
  
  const headers: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  console.log(headers);

  // Clone the response to read it without consuming the stream
  const responseClone = response.clone();
  const text = await responseClone.text();
  console.log('Response body:', text);

  try {
    const json = JSON.parse(text);
    console.log('Parsed JSON:', json);
  } catch (e) {
    console.log('Response is not JSON');
  }

  return response;
};