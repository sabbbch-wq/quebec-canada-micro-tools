# Podcast Show-Notes & Clip Repurposing Workflow (Zero-API)

1. **Local Whisper Transcription:** Run `whisper episode.mp3 --model small --output_format srt` locally ($0).
2. **Timestamp Extraction:** Scan `.srt` for topic shifts (every 5–8 minutes) to build clickable YouTube/Spotify chapters.
3. **Show Notes Structure:**
   - 3-sentence episode hook
   - 5 key takeaways with exact timestamps
   - Guest links & resources mentioned
   - 3 short-form clip timestamps (30–50s each) with suggested vertical hook titles.
4. **Clip Export (FFmpeg):** `ffmpeg -ss 00:14:20 -to 00:15:05 -i episode.mp4 -c copy clip1.mp4`
