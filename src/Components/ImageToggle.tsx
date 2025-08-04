import React, {useState, useEffect} from "react";

type ImageType = {
    imgScr: HTMLImageElement | string;
    name: string;
    location: string;
};

type Props = {
    ImageList: ImageType[];
};

const ImageToggle: React.FC<Props> = ({ImageList}: Props) => {

    const imageArray = Object.values(ImageList) || [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);



    const imagesToShow = windowWidth <= 1152 ? 1 : Math.min(3, imageArray.length); // Show up to 3 images on large screens

    const startIndex = windowWidth <= 1152 ? currentIndex : currentIndex;
    const endIndex = startIndex + imagesToShow;
    const visibleImages = imageArray.slice(startIndex, endIndex);

    const canGoPrev = currentIndex > 0;
    const canGoNext = endIndex < imageArray.length;

    return (
        <div>
            {visibleImages.map((img, idx) => (
                console.log(img.image),
                <div key={startIndex + idx}>
                    <img src={img.image} alt={img.name ? img.name : img.alt } width='320px'/>
                    <p>{img.name}</p>
                    <p>{img.location}</p>
                </div>
            ))}
            <button disabled={!canGoPrev} onClick={() => setCurrentIndex(currentIndex - 1)}>
                &lt;
            </button>
            <button disabled={!canGoNext} onClick={() => setCurrentIndex(currentIndex + 1)}>
                &gt;
            </button>
        </div>
    );
};

export default ImageToggle;