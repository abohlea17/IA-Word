// Placeholder for image helper on frontend
export function showGeneratedImage(base64OrUrl) {
  const img = document.createElement('img');
  img.src = base64OrUrl;
  img.style.maxWidth = '100%';
  return img;
}
