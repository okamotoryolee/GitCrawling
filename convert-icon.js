const pngToIco = require('png-to-ico');
const fs = require('fs');

pngToIco('app-icon.png')
    .then(buf => {
        fs.writeFileSync('app-icon.ico', buf);
        console.log('Icon converted successfully: app-icon.ico');
    })
    .catch(console.error);
