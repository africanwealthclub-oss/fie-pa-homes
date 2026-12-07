import { redirect } from "next/navigation";

/** Old property route — the detail page now lives at /listings/<slug>. */
export default async function OldPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/listings/${id}`);
}
