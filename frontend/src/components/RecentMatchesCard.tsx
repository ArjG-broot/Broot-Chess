import { format, isToday, isYesterday } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../hooks/contextHook";
import { useSendNotification } from "../hooks/NotificationHook";

export const RecentMatchesCard = () => {
  const { games, user } = useUserContext();
  const { sendNotification } = useSendNotification();
  const navigate = useNavigate();

  const recentGames = [...(games || [])]
    .sort(
      (a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime()
    )
    .slice(0, 4);

  function formatMatchTime(dateValue: Date) {
    const date = new Date(dateValue);
    const timeStr = format(date, "hh:mm a");
    if (isToday(date)) return `Today • ${timeStr}`;
    if (isYesterday(date)) return `Yesterday • ${timeStr}`;
    return `${format(date, "dd MMM")} • ${timeStr}`;
  }

  function getResultLabel(result: string) {
    if (result === "Draw") return "Draw";
    if (result === "Loss") return "Lost";
    return "Won";
  }

  return (
    <div className="ui-card flex h-[550px] w-full flex-col !rounded-2xl !bg-[var(--surface)]/85  p-4 shadow-[var(--shadow-md)] md:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">
          Recent Games
        </h2>
        <button
          type="button"
          onClick={() => navigate(`/profile/${user?.id}`)}
          className="flex items-center gap-1 text-xs font-medium text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
        >
          <span>See All</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        {recentGames.length > 0 ? (
          recentGames.map((game) => {
            const opponentName =
              game.opponent?.name || game.opponent?.username || "Opponent";
            const opponentInitial = opponentName.trim().charAt(0).toUpperCase();
            const label = getResultLabel(game.result);

            return (
              <div
                key={game.id}
                className="flex items-center justify-between gap-3.5 rounded-xl border border-zinc-800/50 px-3 py-3 transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)]/70"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <div className="relative size-17 shrink-0">
                    <div className="flex size-full items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface-secondary)] text-base font-semibold text-[var(--foreground)]">
                      {game.opponent?.profile ? (
                        <img
                          src={game.opponent.profile}
                          alt={opponentName}
                          className="size-full object-cover"
                        />
                      ) : (
                        <span>{opponentInitial}</span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-[var(--surface-elevated)] ${
                        label === "Won"
                          ? "bg-emerald-500"
                          : label === "Lost"
                          ? "bg-rose-500"
                          : "bg-zinc-500"
                      }`}
                    />
                  </div>
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="truncate text-lg font-medium text-[var(--foreground)]">
                      {opponentName}
                    </div>
                    <span
                      className="ui-tooltip flex shrink-0 items-center justify-center"
                      data-tooltip={`Played as ${game.playedAs}`}
                    >
                      <img
                        src={
                          game.playedAs === "white"
                            ? "/media/pieces/kw.png"
                            : "/media/pieces/kb.png"
                        }
                        alt={`Played as ${game.playedAs}`}
                        className="size-5 object-contain"
                      />
                    </span>
                  </div>
                </div>

                <span
                  className={`ui-badge shrink-0 !px-3 ${
                    label === "Won"
                      ? "!border-emerald-500/30 !bg-emerald-500/15 !text-emerald-500"
                      : label === "Lost"
                      ? "!border-rose-500/30 !bg-rose-500/15 !text-rose-500"
                      : "!border-[var(--border)] !bg-zinc-500/15 !text-[var(--foreground-muted)]"
                  }`}
                >
                  {label}
                </span>

                <span className="hidden md:inline-block shrink-0 text-xs text-[var(--foreground-muted)]">
                  {formatMatchTime(game.startAt)}
                </span>

                <div className="ml-3 flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/profile/${game.opponent?.id}`)}
                    aria-label={`Analyze match vs ${opponentName}`}
                    data-tooltip="Analysis"
                    className="ui-button ui-button--secondary ui-button--icon shrink-0"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-7"
                    >
                      <path d="M18 20V10" />
                      <path d="M12 20V4" />
                      <path d="M6 20v-6" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      sendNotification(
                        game.opponent.id,
                        "CHALLENGE",
                        "Challenged you for a Rematch"
                      )
                    }
                    aria-label={`Challenge ${opponentName}`}
                    data-tooltip="Challenge"
                    className="ui-button ui-button--secondary ui-button--icon shrink-0"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-7"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path
                        fill="currentColor"
                        stroke="none"
                        d="M4 4h4v4H4zM12 4h4v4h-4zM8 8h4v4H8zM16 8h4v4h-4zM4 12h4v4H4zM12 12h4v4h-4zM8 16h4v4H8zM16 16h4v4h-4z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
            <p className="text-sm text-[var(--foreground-muted)]">
              No matches played yet
            </p>
            <button
              type="button"
              onClick={() => navigate("/game")}
              className="ui-button ui-button--outline ui-button--sm"
            >
              Start a Game
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
