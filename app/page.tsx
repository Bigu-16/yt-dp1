"use client";

import { useState } from "react";
import InputForm from "../component/InputForm";
import VideoDetails from "../component/VideoDetails";

const Home = () => {
    const [videoDetails, setVideoDetails] = useState(null);

    const fetchVideoDetails = async (url: string) => {
        const response = await fetch(`/api/youtube?url=${encodeURIComponent(url)}`);
        const data = await response.json();
        console.log(data);
        setVideoDetails(data);
    };

    return (
        <div>
            <h1>YouTube Downloader</h1>
            <InputForm onSubmit={fetchVideoDetails}/>
            <VideoDetails videoDetails={videoDetails}/>
        </div>
    );
};

export default Home;