import Link from "next/link";

export default function NotFound() {
    return (
        <main className="shell" style={{ textAlign: "center", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
            <h1 style={{ fontSize: "4rem", fontWeight: "bold", margin: 0, color: "var(--accent)" }}>404</h1>
            <h2 style={{ fontSize: "1.5rem", margin: "1rem 0 2rem", fontWeight: "normal" }}>Page not found</h2>
            <p style={{ maxWidth: "400px", margin: "0 auto 2rem", color: "var(--muted)" }}>
                The page you are looking for doesn't exist or has been moved.
            </p>
            <Link href="/" className="hero__link">
                ← Return Home
            </Link>
        </main>
    );
}
