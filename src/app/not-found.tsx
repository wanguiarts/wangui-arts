import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head" style={{ minHeight: "50vh" }}>
      <h1 className="page-title">Page not found</h1>
      <Link className="btn btn-dark" href="/" style={{ alignSelf: "flex-start" }}>
        Back to the homepage
      </Link>
    </div>
  );
}
