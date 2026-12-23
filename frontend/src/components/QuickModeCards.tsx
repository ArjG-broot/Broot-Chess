import { useNavigate } from "react-router-dom";
import { useChessContext, useUserContext } from "../hooks/contextHook";

export const QuickModeCards = () => {
  const navigate = useNavigate();
  const { setActiveTab, setPlayAgainstBot, setGameType, setTimers } =
    useChessContext();
  const { games } = useUserContext();

  const cards = [
    {
      title: "Blitz",
      subtitle: "Fast 5+0 tactical games",
      locked: false,
      onClick: () => {
        setPlayAgainstBot(false);
        setGameType("blitz");
        setTimers({
          whiteTimeLeft: 5 * 60 * 1000,
          blackTimeLeft: 5 * 60 * 1000,
          abandonedDeadline: 120000,
        });
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-15"
        >
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
    {
      title: "Daily",
      subtitle: "Extended 60+0 deep matches",
      locked: false,
      onClick: () => {
        setPlayAgainstBot(false);
        setGameType("daily");
        setTimers({
          whiteTimeLeft: 60 * 60 * 1000,
          blackTimeLeft: 60 * 60 * 1000,
          abandonedDeadline: 600000,
        });
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-15"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ),
    },
    {
      title: "Custom Room",
      subtitle: "Create or join private match",
      locked: false,
      onClick: () => {
        setPlayAgainstBot(false);
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-15"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: "Play with Bot",
      subtitle: "Challenge Stockfish AI",
      locked: false,
      onClick: () => {
        setPlayAgainstBot(true);
        setActiveTab("chessBot");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-15"
        >
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </svg>
      ),
    },
    {
      title: "Game Analysis",
      subtitle: "Review moves & accuracy",
      locked: true,
      onClick: undefined,
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-15"
        >
          <path d="M18 20V10" />
          <path d="M12 20V4" />
          <path d="M6 20v-6" />
        </svg>
      ),
    },
  ];

  const visibleCards =
    games && games.length > 0
      ? cards.filter((card) => card.title !== "Game Analysis")
      : cards;

  function handleInviteWhatsApp() {
    const challengeUrl = `${window.location.origin}/game`;
    const text = `Join me for a chess challenge on BrootChess! ${challengeUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="flex h-full w-fit max-w-full shrink-0 flex-col gap-4 md:gap-5">
      <div className="flex flex-wrap justify-start gap-4 md:gap-5">
        {visibleCards.map((card) => (
          <div
            key={card.title}
            className={`ui-card relative overflow-hidden size-44 gap-4 sm:size-52 md:size-60 shrink-0 flex flex-col items-start justify-end !rounded-xl !bg-[var(--surface-elevated)] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-3px_8px_rgba(9,9,11,0.18),var(--shadow-md)] transition-all duration-200 ${
              card.locked
                ? "select-none pointer-events-none"
                : "hover:border-[var(--border-strong)]"
            }`}
          >
            {card.locked && (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-zinc-950/70 backdrop-blur-[2px] text-zinc-100"
              >
                <div className="flex size-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <span className="text-xs font-medium tracking-wide uppercase text-zinc-300">
                  Locked
                </span>
              </div>
            )}
            <div className="mb-auto flex w-full items-start justify-end absolute top-5 right-5">
              <button
                type="button"
                disabled={card.locked}
                onClick={card.onClick}
                aria-label={card.title}
                className="ui-button !size-16 flex-col items-center justify-center !gap-0 !p-1.5 !rounded-lg !border-2 !border-zinc-300 !bg-zinc-100 !text-zinc-900 !text-base !font-bold shadow-[0_4px_0_#71717a] hover:!bg-white active:translate-y-[3px] active:shadow-[0_1px_0_#71717a]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="size-4 shrink-0"
                >
                  <path
                    fill="currentColor"
                    d="M46.5 3h7v6.5H60v6.5h-6.5v5.5h-7V16H40V9.5h6.5V3z"
                  />
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    d="M50 21c-5.6 3-9.2 8.2-9.2 14.2 0 6.3 4 12.2 9.2 17.6 5.2-5.4 9.2-11.3 9.2-17.6 0-6-3.6-11.2-9.2-14.2z"
                  />
                  <path
                    fill="currentColor"
                    d="M50 26.8c2.1 2.3 3 5 3 7.8 0 3-1.1 5.5-3 7.4-1.9-1.9-3-4.4-3-7.4 0-2.8.9-5.5 3-7.8z"
                  />
                  <path fill="currentColor" d="M48.2 52h3.6v15h-3.6z" />
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    d="M41.2 40.2C33.8 32 23 29 14.5 33.5 6 38 4 48.5 8.5 57c3 5.5 6.8 9.2 10.5 12"
                  />
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    d="M58.8 40.2C66.2 32 77 29 85.5 33.5 94 38 96 48.5 91.5 57c-3 5.5-6.8 9.2-10.5 12"
                  />
                  <path
                    fill="currentColor"
                    d="M44.2 62.5c-1-12.3-6.4-21.8-15.7-24.8-8.3-2.7-16.2 2-17.2 9.8-1 7.4 4.8 13.8 12.2 17.8 6.4-1.8 13.3-2.8 20.7-2.8z"
                  />
                  <path
                    fill="currentColor"
                    d="M55.8 62.5c1-12.3 6.4-21.8 15.7-24.8 8.3-2.7 16.2 2 17.2 9.8 1 7.4-4.8 13.8-12.2 17.8-6.4-1.8-13.3-2.8-20.7-2.8z"
                  />
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    d="M17.5 68.5C34 62.5 66 62.5 82.5 68.5l-1.7 18C66 96.5 34 96.5 19.2 86.5l-1.7-18zm6.7 7.7c13.8-4.7 37.8-4.7 51.6 0 .8 1.4.4 3-1 3.3-13.3-4.2-36.3-4.2-49.6 0-1.4-.3-1.8-1.9-1-3.3zm0 7.6c13.8-4.7 37.8-4.7 51.6 0 .8 1.4.4 3-1 3.3-13.3-4.2-36.3-4.2-49.6 0-1.4-.3-1.8-1.9-1-3.3z"
                  />
                </svg>
                <span>Play</span>
              </button>
            </div>
            <div className="text-[var(--foreground)] size-12 mb-3">{card.icon}</div>
            <div className="flex flex-col items-start gap-1">
              <div className="text-xl font-semibold text-[var(--foreground)]">
                {card.title}
              </div>
              <div className="text-base h-12 text-[var(--foreground-muted)]">
                {card.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ui-card relative flex min-h-48 w-full flex-1 flex-col justify-between overflow-hidden !rounded-xl !bg-[var(--surface-elevated)] p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-3px_8px_rgba(9,9,11,0.18),var(--shadow-md)] md:min-h-56 md:p-7">
        <div className="relative z-10 flex items-start gap-3.5">
          <div className="mt-0.5 text-[var(--foreground)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              Play with Friends
            </h3>
            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              Challenge your friends for a private game
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-5">
          <button
            type="button"
            onClick={handleInviteWhatsApp}
            className="ui-button ui-button--secondary !rounded-full !px-5 !text-sm !font-medium"
          >
            <span>Invite Friends</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="pointer-events-none absolute -bottom-3 -right-3 size-32 text-[var(--foreground)] opacity-[0.07]"
        >
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      </div>
    </section>
  );
};
