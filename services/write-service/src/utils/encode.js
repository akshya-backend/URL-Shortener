import base62 from "base62";

const MAX = 62n ** 7n; // 62^7

export function encodeBase62(id) {
  let n = BigInt(id) % MAX;       // reduce to safe range
  let encoded = base62.encode(Number(n)); // ✅ convert to Number

  console.log("Encoded value:", encoded);

  // Ensure exactly 7 chars
  if (encoded.length > 7) {
    console.log("Encoded length greater than 7, slicing:", encoded);
    encoded = encoded.slice(-7);
  }

  return encoded.padStart(7, "0");
}
