"use client"

import { useEffect, useRef } from "react"

export default function DemoVideo() {
    const ref = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        const video = ref.current
        if (!video || !("IntersectionObserver" in window)) return
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                video.preload = "metadata"
                observer.disconnect()
            }
        }, { rootMargin: "250px" })
        observer.observe(video)
        return () => observer.disconnect()
    }, [])

    return (
        <video
            controls
            playsInline
            ref={ref}
            preload="none"
            width={1920}
            height={1080}
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            onContextMenu={(event) => event.preventDefault()}
            className="w-full h-auto block mx-auto"
        >
            <source src="/demo.mp4" type="video/mp4" />
            Tarayıcınız bu videoyu desteklemiyor.
        </video>
    )
}
