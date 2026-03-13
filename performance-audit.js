import fs from 'fs';
import path from 'path';

const analyzeBundleSize = () => {
  const distPath = './dist/assets';
  const files = fs.readdirSync(distPath);
  
  console.log('=== Bundle Size Analysis ===\n');
  
  let totalSize = 0;
  const fileSizes = [];
  
  files.forEach(file => {
    const filePath = path.join(distPath, file);
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    totalSize += stats.size;
    
    fileSizes.push({
      name: file,
      size: stats.size,
      sizeKB: parseFloat(sizeKB)
    });
  });
  
  fileSizes.sort((a, b) => b.size - a.size);
  
  console.log('Largest files:');
  fileSizes.slice(0, 10).forEach(file => {
    console.log(`${file.name}: ${file.sizeKB} KB`);
  });
  
  console.log(`\nTotal bundle size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  
  const largeFiles = fileSizes.filter(f => f.sizeKB > 100);
  if (largeFiles.length > 0) {
    console.log(`\n⚠️  Files over 100KB that need attention:`);
    largeFiles.forEach(file => {
      console.log(`  ${file.name}: ${file.sizeKB} KB`);
    });
  }
};

const checkImageOptimization = () => {
  const imagesPath = './public/images';
  const optimizedPath = './public/images/optimized';
  
  console.log('\n=== Image Optimization Analysis ===\n');
  
  if (fs.existsSync(optimizedPath)) {
    const originalFiles = fs.readdirSync(imagesPath).filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f));
    const optimizedFiles = fs.readdirSync(optimizedPath);
    
    console.log(`Original images: ${originalFiles.length}`);
    console.log(`Optimized images: ${optimizedFiles.length}`);
    
    let originalSize = 0;
    let optimizedSize = 0;
    
    originalFiles.forEach(file => {
      const filePath = path.join(imagesPath, file);
      if (fs.existsSync(filePath)) {
        originalSize += fs.statSync(filePath).size;
      }
    });
    
    optimizedFiles.forEach(file => {
      const filePath = path.join(optimizedPath, file);
      optimizedSize += fs.statSync(filePath).size;
    });
    
    if (originalSize > 0 && optimizedSize > 0) {
      const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(1);
      console.log(`\nSize reduction: ${savings}%`);
      console.log(`Original: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
      console.log(`Optimized: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`);
    }
  }
};

analyzeBundleSize();
checkImageOptimization();
