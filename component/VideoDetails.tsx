"use client"

interface VideoDetailsProps {
    videoDetails: {
        title: string;
        thumbnail: string;
        duration: string;
        description: string;
    } | null;
}

const videoDetails: React.FC<VideoDetailsProps> =  ({ videoDetails }) => {
    if (!videoDetails) {
        return null;
    }

    return (
        <div style = {{border: "1px solid #ccc", padding: "16px",marginTop: "16px", borderRadius: "8px"}}>
            <h2>{videoDetails.title}</h2>
            <img src={videoDetails.thumbnail} alt={videoDetails.title} style={{maxWidth: "100%", height: "auto"}} />
            <p><strong>Duration:</strong>{videoDetails.duration}</p>
            <p><strong>Description:</strong>{videoDetails.description}</p>
        </div>
    );
}

export default videoDetails;