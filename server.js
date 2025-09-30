const express = require('express');
const { spawn } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// Replace with your HLS URL
const HLS_URL = 'https://air.pc.cdn.bitgravity.com/air/live/pbaudio210/chunklist.m3u8';

app.get('/stream.mp3', (req, res) => {
    res.setHeader('Content-Type', 'audio/mpeg');

    const ffmpeg = spawn('ffmpeg', [
        '-i', HLS_URL,
        '-f', 'mp3',
        '-content_type', 'audio/mpeg',
        '-'
    ]);

    ffmpeg.stdout.pipe(res);

    ffmpeg.stderr.on('data', (data) => {
        console.error(`FFmpeg error: ${data}`);
    });

    ffmpeg.on('close', (code) => {
        res.end();
    });

    req.on('close', () => {
        ffmpeg.kill('SIGKILL');
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
