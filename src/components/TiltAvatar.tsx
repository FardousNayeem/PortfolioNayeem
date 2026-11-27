"use client";

import Image from "next/image";
import Tilt from "react-parallax-tilt";
import avatar from "@/assets/avatar.svg";

export default function TiltAvatar() {
  return (
    <Tilt>
      <Image src={avatar} className="img-fluid" alt="Illustrated avatar" />
    </Tilt>
  );
}
