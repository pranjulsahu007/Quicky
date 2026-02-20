const sharp = require('sharp');

async function processIcon() {
    const input = 'assets/images/raw-icon.jpg.jpeg';

    try {
        // 1. Generate main 1024x1024 app icon
        await sharp(input)
            .resize(1024, 1024, { fit: 'cover' })
            .png()
            .toFile('assets/images/icon.png');

        // 2. Generate android adaptive foreground (1024x1024)
        await sharp(input)
            .resize(1024, 1024, { fit: 'cover' })
            .png()
            .toFile('assets/images/android-icon-foreground.png');

        // 3. Generate splash screen icon (contains man in center)
        await sharp(input)
            .resize(800, 800, { fit: 'contain', background: { r: 217, g: 235, b: 181, alpha: 1 } }) // Approximate green background of the image
            .png()
            .toFile('assets/images/splash-icon.png');

        console.log('Icons perfectly cropped, resized and overwritten successfully =)');
    } catch (error) {
        console.error('Failed to process icon:', error);
    }
}

processIcon();
