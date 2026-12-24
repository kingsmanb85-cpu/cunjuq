function utf8Length(value: string) {
  const encoded = encodeURIComponent(value);
  return encoded.includes('%') ? encoded.length / 3 : encoded.length;
}

export function splitSecureStorageValue(value: string, maximumBytes = 1800) {
  const chunks: string[] = [];
  let chunk = '';
  let chunkBytes = 0;
  for (const character of value) {
    const characterBytes = utf8Length(character);
    if (chunk && chunkBytes + characterBytes > maximumBytes) {
      chunks.push(chunk);
      chunk = '';
      chunkBytes = 0;
    }
    chunk += character;
    chunkBytes += characterBytes;
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}
