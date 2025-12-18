'use client'

import { toPng } from 'html-to-image';

interface DownloadButtonProps {
    downloadableRef: any;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({ downloadableRef }) => {

    return (
        <div
            onClick={async () => {
                const dataUrl = await toPng(downloadableRef.current, {
                    cacheBust: true,
                    pixelRatio: 2, // higher quality
                    backgroundColor: 'white', // avoids transparent bg
                });
                const link = document.createElement('a');
                link.download = 'clockfolio.png';
                link.href = dataUrl;
                link.click();
            }}
            className="bg-gray-300 px-5 py-[3px] rounded-xl cursor-pointer">
            Download
        </div>
    )
}