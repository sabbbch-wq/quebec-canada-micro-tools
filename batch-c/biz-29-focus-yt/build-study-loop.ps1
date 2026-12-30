# PowerShell Script: Combine Royalty-Free Audio + Loop Image into 1-Hour Study Video (1080p)
# Usage: .\build-study-loop.ps1 -Image "bg.png" -Audio "rain_lofi.mp3" -Output "study_1hr.mp4"
param(
  [string]$Image = "bg.png",
  [string]$Audio = "audio.mp3",
  [string]$Output = "study_1hr.mp4"
)

ffmpeg -y -loop 1 -i $Image -stream_loop -1 -i $Audio `
  -c:v libx264 -tune stillimage -c:a aac -b:a 192k `
  -pix_fmt yuv420p -t 3600 -shortest $Output
