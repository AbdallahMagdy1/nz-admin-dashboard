// src/shared/utils/encryption.ts
import CryptoJS from 'crypto-js';

// These should match your C# constants
const _key = "1502d0eff20af2b1360c7b18392a29f9";
const _iv = "2b08ebb6ada0057e";

// Encryption function
export function encrypt(plainText: string): string {
  const key = CryptoJS.enc.Utf8.parse(_key);
  const iv = CryptoJS.enc.Utf8.parse(_iv);
  
  const encrypted = CryptoJS.AES.encrypt(
    plainText,
    key,
    { 
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );
  
  return encrypted.toString();
}

// Decryption function
export function decrypt(cipherText: string): string {
  const key = CryptoJS.enc.Utf8.parse(_key);
  const iv = CryptoJS.enc.Utf8.parse(_iv);
  
  const decrypted = CryptoJS.AES.decrypt(
    cipherText,
    key,
    { 
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );
  
  return decrypted.toString(CryptoJS.enc.Utf8);
}

// Encrypt and return Base64
export function encryptToBase64(plainText: string): string {
  const encrypted = encrypt(plainText);
  const wordArray = CryptoJS.enc.Base64.parse(encrypted);
  return CryptoJS.enc.Base64.stringify(wordArray);
}

// Decrypt from Base64
export function decryptFromBase64(base64Cipher: string): string {
  const parsedWordArray = CryptoJS.enc.Base64.parse(base64Cipher);
  const cipherText = parsedWordArray.toString(CryptoJS.enc.Base64);
  return decrypt(cipherText);
}