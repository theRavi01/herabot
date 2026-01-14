import React from 'react';

type VideoCardProps = {
  title: string;
  src: string;
};

export default function VideoCard({ title, src }: VideoCardProps) {
  return (
    <div className="col-md-3">
      <div className="card p-2">
        <div className="video-thumb">
          <iframe
            src={src}
            width="100%"
            height="180"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={title}
          ></iframe>
        </div>
        <h6 className="mt-2">{title}</h6>
      </div>
    </div>
  );
}
