import { redirect } from "next/navigation";

// Early Works now lives with the other methods at /work/early.
export default function EarlyWorksRedirect() {
  redirect("/work/early");
}
