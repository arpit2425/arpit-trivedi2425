import { getAllTestimonials } from "@/lib/queries/testimonials";
import { TestimonialsClient } from "@/components/admin/testimonials-client";

export default async function AdminTestimonialsPage() {
  const testimonials = await getAllTestimonials();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Testimonials</h2>
        <p className="text-muted-foreground">
          Manage testimonials from colleagues and clients.
        </p>
      </div>

      <TestimonialsClient testimonials={testimonials} />
    </div>
  );
}
