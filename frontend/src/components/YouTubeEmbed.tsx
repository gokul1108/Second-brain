interface YouTubeEmbedProps {
  url: string;
}

const YouTubeEmbed= (props:YouTubeEmbedProps) => {
  const videoId = props.url.split("v=")[1]?.split("&")[0]; 
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
      <iframe
        width="100%"
        height="100%"
        src={embedUrl}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export default YouTubeEmbed;
