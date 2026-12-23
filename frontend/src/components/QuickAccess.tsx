import { useNavigate } from "react-router-dom";
import { Rating } from "../context/userProvider";
import { useChessContext } from "../hooks/contextHook";

export const QuickAccess = ({ Ratings }: { Ratings: Rating }) => {
  const navigate = useNavigate();
  const { setGameType, setActiveTab, setPlayAgainstBot } = useChessContext();

  const cards = [
    {
      title: "Blitz",
      subtitle: `${Ratings.blitz} · 5 min`,
      onClick: () => {
        setPlayAgainstBot(false);
        setGameType("blitz");
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-7"
        >
          <path d="M13 2 4.09 12.69A1 1 0 0 0 4.86 14.3H11l-1 7.7 8.91-10.69a1 1 0 0 0-.77-1.61H12l1-7.7z" />
        </svg>
      ),
    },
    {
      title: "Rapid",
      subtitle: `${Ratings.rapid} · 15 min`,
      onClick: () => {
        setPlayAgainstBot(false);
        setGameType("rapid");
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-7"
        >
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2.5 2.5" />
          <path d="M9 2h6" />
          <path d="M12 2v3" />
        </svg>
      ),
    },
    {
      title: "Daily",
      subtitle: `${Ratings.daily} · 60 min`,
      onClick: () => {
        setPlayAgainstBot(false);
        setGameType("daily");
        setActiveTab("newgame");
        navigate("/game");
      },
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-7"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
        </svg>
      ),
    },
    {
      title: "Play Bot",
      subtitle: "Practice with AI",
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
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-7"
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
  ];

  return (
    <section className="mx-auto mb-6 w-full max-w-[1600px] px-4 md:px-6">
      <div className="flex flex-col items-stretch gap-4 lg:flex-row">
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          {cards.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.onClick}
              className="ui-card flex aspect-square w-full flex-col items-start justify-between !rounded-xl bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] cursor-pointer md:p-5"
            >
              <div className="text-[var(--foreground)]">{card.icon}</div>
              <div className="w-full">
                <div className="text-base font-semibold text-[var(--foreground)] md:text-lg">
                  {card.title}
                </div>
                <div className="mt-0.5 text-xs text-[var(--foreground-muted)] md:text-sm">
                  {card.subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setPlayAgainstBot(false);
            setActiveTab("newgame");
            navigate("/game");
          }}
          className="ui-button ui-button--primary flex w-full shrink-0 flex-col items-center justify-center gap-2.5 !rounded-xl !p-5 lg:aspect-square lg:w-44"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className="size-12 shrink-0"
          >
            {/* Hand gripping the pawn */}
            <path
              d="M20 26c-1.5-5.5 2.5-11 9-12.5 6.5-1.5 14 0 18.5 4.5 3.2 3.2 4 8 2.5 12-.8 2.1-3.2 3-5.2 2.2-1.8-.7-2.6-2.6-2.1-4.3.5-1.6-.2-3.4-1.8-4.1-2.5-1.1-6.5-1-9.2.2-2.2 1-3.6 3.1-3.3 5.5.2 1.8-1 3.5-2.8 3.8-2.2.4-4.8-1.1-5.6-3.3Z"
              fill="currentColor"
              opacity="0.72"
            />
            {/* Chess pawn */}
            <circle cx="31" cy="29" r="6" fill="currentColor" />
            <path
              d="M24 36.5c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2s-.9 2-2 2h-1.4l2.9 10.5H24.5l2.9-10.5H26c-1.1 0-2-.9-2-2Z"
              fill="currentColor"
            />
            <rect
              x="20"
              y="50"
              width="22"
              height="4.5"
              rx="2.25"
              fill="currentColor"
            />
          </svg>
          <span className="text-lg font-bold tracking-tight">Play</span>
        </button>
      </div>
    </section>
  );
};
