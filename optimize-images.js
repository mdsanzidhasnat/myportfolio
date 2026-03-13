import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imageDir = './public/images';
const outputDir = './public/images/optimized';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const images = [
  'bond.png',
  'Maxlife.png', 
  'preview.png',
  'radix.png',
  'react.webp',
  'sapphire.png',
  'typescript.webp'
];

async function optimizeImages() {
  for (const image of images) {
    const inputPath = path.join(imageDir, image);
    const outputPath = path.join(outputDir, image.replace(/\.(png|webp)$/, '.webp'));
    
    try {
      await sharp(inputPath)
        .resize({ width: Math.min(800, 1024), withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(outputPath);
      
      console.log(`Optimized ${image} -> ${path.basename(outputPath)}`);
      
      const originalSize = fs.statSync(inputPath).size;
      const optimizedSize = fs.statSync(outputPath).size;
      const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(1);
      
      console.log(`Size reduction: ${savings}% (${(originalSize/1024/1024).toFixed(1)}MB -> ${(optimizedSize/1024/1024).toFixed(1)}MB)`);
    } catch (error) {
      console.error(`Error optimizing ${image}:`, error.message);
    }
  }
}

optimizeImages();
