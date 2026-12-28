import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-ink py-32 text-ivory">
      <Container>
        <h1 className="text-h1 max-w-[16ch]">This page isn&rsquo;t on our books</h1>
        <p className="mt-6 max-w-[48ch] text-lead text-mist">The link may be old or mistyped. Try the services list, or get in touch and we&rsquo;ll point you the right way.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/services" size="lg">Browse services</Button>
          <Button href="/contact" variant="outline-light" size="lg">Contact us</Button>
        </div>
      </Container>
    </section>
  );
}
