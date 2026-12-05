import { ProblemReportForm } from "@/components/shared/problem-report-form";
import { Container } from "@/components/ui/container";

export default function ReportPage() {
  return (
    <Container className="max-w-2xl py-12">
      <h1 className="text-2xl font-bold text-black">Signaler un problème</h1>
      <p className="mt-2 text-black-60">
        Un bug ? Un document illisible ? Tu ne trouves pas ce que tu cherches ?
        Écris-nous.
      </p>
      <div className="mt-8 rounded-2xl border border-black-10 bg-white p-5 sm:p-7">
        <ProblemReportForm />
      </div>
    </Container>
  );
}
