import { getTeamById } from "@/lib/data/players"

interface TeamBadgeProps {
  teamId: string
}

export function TeamBadge({ teamId }: TeamBadgeProps) {
  const team = getTeamById(teamId)

  if (!team) {
    return <span className="text-sm">{teamId}</span>
  }

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold"
      style={{
        backgroundColor: team.colorPrimary,
        color: team.colorSecondary,
      }}
    >
      {team.name}
    </span>
  )
}
