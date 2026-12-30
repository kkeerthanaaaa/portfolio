import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <h1 className="text-6xl">Page <em>not found</em></h1>
      <p className="mt-4 text-soft">That address doesn’t match anything here.</p>
      <Link to="/" className="btn-solid mt-8">Back to home</Link>
    </section>
  )
}
