import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Andrew Diab - Portfolio";
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: "#0a0f16",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "sans-serif",
                    color: "white",
                    backgroundImage: "radial-gradient(circle at 15% 0%, rgba(45, 212, 191, 0.15) 0%, transparent 25%), radial-gradient(circle at 85% 0%, rgba(99, 102, 241, 0.15) 0%, transparent 25%)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <div
                        style={{
                            fontSize: 64,
                            fontWeight: 700,
                            background: "linear-gradient(to right, #f1f5f9, #cbd5e1)",
                            backgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        Andrew Diab
                    </div>
                    <div
                        style={{
                            fontSize: 32,
                            color: "#94a3b8",
                            textAlign: "center",
                            maxWidth: "800px",
                        }}
                    >
                        Embedded & Mobile Software Engineer
                    </div>
                    <div
                        style={{
                            display: "flex",
                            gap: "1rem",
                            marginTop: "2rem",
                        }}
                    >
                        {["Swift", "C++", "Python", "Embedded"].map((tag) => (
                            <div
                                key={tag}
                                style={{
                                    padding: "0.5rem 1.5rem",
                                    background: "rgba(30, 41, 59, 0.6)",
                                    border: "1px solid rgba(255, 255, 255, 0.1)",
                                    borderRadius: "12px",
                                    color: "#2dd4bf",
                                    fontSize: 20,
                                }}
                            >
                                {tag}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
