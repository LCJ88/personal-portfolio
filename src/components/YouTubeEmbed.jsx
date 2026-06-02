import './YouTubeEmbed.css';

export default function YouTubeEmbed({ videoId, title }) {
  if (!videoId) {
    return (
      <div className="yt-placeholder">
        <span>Video coming soon</span>
      </div>
    );
  }

  return (
    <div className="yt-wrap">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
