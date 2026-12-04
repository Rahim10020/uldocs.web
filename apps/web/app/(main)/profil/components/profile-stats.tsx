import { formatCount } from "@/lib/format";

type ProfileStatsProps = {
  documents: number;
  points: number;
  views: number;
};

/** Compteurs clés du profil : documents, points et vues cumulées. */
export function ProfileStats({ documents, points, views }: ProfileStatsProps) {
  const stats = [
    { label: "documents partagés", value: documents },
    { label: "points", value: points },
    { label: "vues", value: views },
  ];

  return (
    <dl className="flex flex-wrap items-start gap-2.5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="inline-flex items-center gap-1 rounded-md border border-black-20 bg-white px-2.5 py-1.5 text-xs sm:text-sm"
        >
          <dd className="font-semibold text-black">
            {formatCount(stat.value)}
          </dd>
          <dt className="font-medium text-black-70">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}
