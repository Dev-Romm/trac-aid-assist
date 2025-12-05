// Image hashing utilities for deterministic simulation

export async function computeImageHash(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

export function seedFromHash(hash: string): number {
  // Use first 8 chars of hash to create a numeric seed
  const seedHex = hash.slice(0, 8);
  return parseInt(seedHex, 16);
}
