# Codeophobia Demo Videos

Place your promotional/demo video file at:

**`/apps/web/public/videos/codeophobia-demo.mp4`**

## Supported Formats

The video player supports the following formats:
- MP4 (H.264 codec) - **Recommended**
- WebM
- Ogg

## Video Specifications

For best compatibility:
- **Resolution**: 1920x1080 (16:9 aspect ratio) or 1280x720
- **Duration**: 1-3 minutes recommended
- **File size**: Keep under 50MB for optimal loading
- **Codec**: H.264 for MP4 is the most widely supported

## Integration

The video is configured in `src/components/landing/hero-section.tsx` via the VideoModal component. The default source is:
```
/videos/codeophobia-demo.mp4
```

To change the video source, update the `videoSrc` prop in the VideoModal component:
```tsx
<VideoModal
  isOpen={isVideoModalOpen}
  onClose={handleCloseVideoModal}
  videoSrc="/videos/your-video.mp4"
  videoTitle="Your Video Title"
/>
```

## After Adding Your Video

1. Restart the development server: `npm run dev` (in apps/web)
2. Navigate to the landing page (/)
3. Click "Watch Demo" button to test the video playback