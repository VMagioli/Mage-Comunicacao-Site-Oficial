/**
 * Comprime e converte imagens PNG/JPG/WebP para WebP no navegador via <canvas>
 * antes do envio ao Supabase Storage (redução típica de 70% a 95%).
 */
export async function compressImageToWebP(
  file: File,
  options?: { maxWidth?: number; maxHeight?: number; quality?: number }
): Promise<File> {
  // GIFs animados ou SVGs não devem passar por canvas
  if (file.type === 'image/gif' || typeof window === 'undefined') {
    return file;
  }

  const maxWidth = options?.maxWidth ?? 1600;
  const maxHeight = options?.maxHeight ?? 3600;
  const quality = options?.quality ?? 0.82;

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      const withinBounds = width <= maxWidth && height <= maxHeight;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          // Se já era WebP dentro das dimensões e o original era menor, mantém original
          if (file.type === 'image/webp' && withinBounds && file.size <= blob.size) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, '') || 'imagem';
          const webpFile = new File([blob], `${baseName}.webp`, {
            type: 'image/webp',
            lastModified: Date.now(),
          });
          resolve(webpFile);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}
