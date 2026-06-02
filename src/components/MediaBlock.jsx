import './MediaBlock.css';

export default function MediaBlock({ src, title }) {
  if (!src) {
    return (
      <div className="media-block media-block--placeholder">
        <span>Photo / video coming soon</span>
      </div>
    );
  }

  const isVideo = /\.(mp4|webm|mov)$/i.test(src);

  if (isVideo) {
    return (
      <div className="media-block">
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          aria-label={title}
        />
      </div>
    );
  }

  return (
    <div className="media-block">
      <img src={src} alt={title} />
    </div>
  );
}
