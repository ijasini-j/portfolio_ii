import { useState, useRef, useEffect } from "react";

const WorkVideo = ({ src }) => (
  <video
    className="work-video relative z-10 block w-full lg:w-[600px] max-h-[400px] object-contain rounded-3xl shadow-lg"
    src={src}
    autoPlay
    loop
    muted
    playsInline
  />
);

export default WorkVideo;
