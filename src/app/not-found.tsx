import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory-light pt-24">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-5 max-w-2xl">This space is still being planned.</h1>
        <p className="body-lg mt-6 max-w-lg">The page you are looking for doesn&rsquo;t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/products" variant="outline">
            View products
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
