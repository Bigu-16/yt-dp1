import { useState } from 'react';

const InputForm = ({ onSubmit } : { onSubmit: (url: string) => void}) => {
    const [url, setUrl] = useState("");

    const handelSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (url) {
            onSubmit(url);
        }
    };

    return (
        <form onSubmit={handelSubmit}>
            <input 
                type="text" placeholder='Enter YouTube URL' value={url} onChange={(e) => setUrl(e.target.value)}
            />
            <button type="submit"> Fetch Video </button>
        </form>
    );
};

export default InputForm;