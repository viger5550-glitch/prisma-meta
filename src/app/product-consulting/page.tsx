import { redirect } from "next/navigation";

/** Раздел консалтинга переехал на /consulting. */
export default function ProductConsultingRoute() {
  redirect("/consulting");
}
