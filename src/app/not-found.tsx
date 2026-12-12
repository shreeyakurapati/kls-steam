import Link from "next/link";

export default function NotFound() {
  return (
    <div className="narrow page-head">
      <p className="eyebrow">404</p>
      <h1>This page drifted off like a dream at sunrise.</h1>
      <p>It may never have existed. Try the table of contents instead.</p>
      <Link className="btn btn-solid" href="/issue">Back to the issue</Link>
    </div>
  );
}
