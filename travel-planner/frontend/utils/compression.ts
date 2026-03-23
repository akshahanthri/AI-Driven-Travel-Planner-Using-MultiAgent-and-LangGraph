
import pako from 'pako';

// Helper to convert Uint8Array to a string that btoa can handle
const uint8ArrayToString = (arr: Uint8Array): string => {
  let str = '';
  const chunkSize = 8192;
  for (let i = 0; i < arr.length; i += chunkSize) {
    str += String.fromCharCode.apply(null, arr.subarray(i, i + chunkSize) as unknown as number[]);
  }
  return str;
};

// Helper to convert a string from atob back to Uint8Array
const stringToUint8Array = (str: string): Uint8Array => {
  const arr = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) {
    arr[i] = str.charCodeAt(i);
  }
  return arr;
};

export const compressToURI = (data: object): string | null => {
    try {
        const jsonString = JSON.stringify(data);
        const compressed = pako.deflate(jsonString);
        const base64 = btoa(uint8ArrayToString(compressed));
        // URL-safe base64
        return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    } catch (e) {
        console.error("Compression failed:", e);
        return null;
    }
};

export const decompressFromURI = (uriComponent: string): any | null => {
    try {
        let base64 = uriComponent.replace(/-/g, '+').replace(/_/g, '/');
        // Base64 padding is not strictly necessary for atob in modern browsers but good practice
        while (base64.length % 4) {
          base64 += '=';
        }
        const compressedString = atob(base64);
        const compressed = stringToUint8Array(compressedString);
        const jsonString = pako.inflate(compressed, { to: 'string' });
        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Decompression failed:", e);
        return null;
    }
};
