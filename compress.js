const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images');
const files = fs.readdirSync(dir);

async function processImages() {
  for (const file of files) {
    if (file.endsWith('.png') || file.endsWith('.jpg')) {
      const filePath = path.join(dir, file);
      const ext = path.extname(file);
      const webpPath = filePath.replace(ext, '.webp');
      
      try {
        await sharp(filePath)
          .resize(800, null, { withoutEnlargement: true }) // resize to max 800px width
          .webp({ quality: 75 }) // compress heavily to webp
          .toFile(webpPath);
          
        if (ext !== '.webp') {
          fs.unlinkSync(filePath); // remove original to save space
        }
        console.log('Compressed:', file, '->', path.basename(webpPath));
      } catch (err) {
        console.error('Error compressing', file, err);
      }
    }
  }
}

processImages();
