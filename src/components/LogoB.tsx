"use client";

import React from "react";

interface LogoBProps {
    className?: string;
}

export const LogoB = React.forwardRef<SVGSVGElement, LogoBProps>(
    ({ className }, ref) => {
        return (
            <svg
                ref={ref}
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={className}
                style={{ width: "100%", height: "100%" }}
            >
                {/* Brand Logo Paths from Frame 44.svg */}
                <path
                    id="logo-p1"
                    d="M24.6193 20L21.5688 23.53C25.8289 23.53 25.2445 28.6506 25.4549 29.6677L28.3797 26.013C28.5048 21.7135 27.7945 20.2104 24.6193 20Z"
                    fill="currentColor"
                />
                <path
                    id="logo-p2"
                    d="M31.0655 39.2315L35.8072 34.7981C30.2655 34.7981 25.4339 35.7866 25.4339 29.6158L21.0391 34.3488C21.0391 38.0932 22.7379 39.2315 31.0655 39.2315Z"
                    fill="currentColor"
                />
                <path
                    id="logo-p3"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M28.2798 34.4087L28.3933 26.0661L31.0956 24.0441V24.104V31.563L28.2798 34.4087Z"
                    fill="currentColor"
                />
                <path
                    id="logo-p4"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M34.8101 27.7586C34.9289 26.3325 33.545 24.0814 31.1551 24.0446L34.6603 20.5393C37.3462 21.1698 38.1227 21.9961 38.3449 24.2238C37.2228 25.3987 34.9502 27.704 34.8163 27.7603L34.8101 27.7586Z"
                    fill="currentColor"
                />
                <path
                    id="logo-p5"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M35.7986 34.7083L31.0956 31.563L34.8101 27.7586C34.8098 27.7616 34.8119 27.7621 34.8163 27.7603C37.5999 28.5265 38.5371 29.6149 38.3449 32.0422L35.7986 34.7083Z"
                    fill="currentColor"
                />
            </svg>
        );
    }
);

LogoB.displayName = "LogoB";
