import { useNavigate } from "react-router-dom";
import { User } from "../context/userProvider";
import { useUserContext } from "../hooks/contextHook";
import { FriendsCard } from "./FriendsCard";

export const ProfileHero = () => {
  const { user, theme } = useUserContext();
  const navigate = useNavigate();

  const displayName = user?.name || user?.username || "Player";

  return (
    <section className="relative mx-auto mb-2 w-full max-w-[2100px] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-125 origin-bottom bg-cover bg-bottom"
        style={{
          backgroundImage: theme
            ? "url(/media/hero-chess-light.jpg)"
            : "url(/media/hero-chess.jpg)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 22%, black 80%, transparent 100%), linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 22%, black 80%, transparent 100%), linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
      {!theme && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--background)]/95 via-[var(--background)]/65 to-transparent"
        />
      )}

      <div className="relative z-10 mx-auto grid min-h-[640px] md:min-h-[720px] max-w-[2100px] grid-cols-1 items-stretch gap-6 px-4 pt-30 pb-4 md:px-6 md:pt-32 md:pb-6 lg:grid-cols-[1fr_660px]">
        <div className="flex flex-col items-start self-center ml-6">
          <span className="ui-badge mb-4 !px-5 !py-3 !text-lg">
            Welcome back, {displayName}!
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-[80px] leading-[1.12]">
            Ready to
            <br />
            make your next move?
          </h1>
          <p className="mt-3 max-w-md text-sm text-[var(--foreground-muted)] md:text-xl">
            Play, challenge and improve on BrootChess.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/game")}
              className="ui-button ui-button--primary ui-button--lg !min-h-16 !px-10 !text-xl !rounded-xl gap-3"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="size-7 shrink-0"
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
              <span>Start a Game</span>
            </button>

            <button
              type="button"
              disabled
              className="ui-button ui-button--outline ui-button--lg !min-h-16 !px-10 !text-xl !rounded-xl gap-3"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 shrink-0"
              >
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
              <span>Explore Modes</span>
            </button>
          </div>
        </div>

        <FriendsCard />
      </div>
    </section>
  );
};

export const Profile = () => {
  const { user, theme } = useUserContext();
  const navigate =useNavigate()

  return (
    <>
      <div className="flex flex-row items-end Profile h-fit w-full mb-2 py-1">
        <div 
        onClick={() => navigate(`/profile/${user?.id}`)}
        className={`Profile border-3 size-18 rounded-md cursor-pointer hover:brightness-90`}>
          <img
            className="rounded-sm"
            src={user?.profile ? user?.profile : "/media/chessboard.png"}
            alt=""
          />
        </div>
        <div className="flex flex-col mb-0.5">
          <div
            className={`${
              theme ? "text-zinc-800" : "text-zinc-200"
            } text-3xl px-2 font-[800] cursor-default`}
          >
            {user?.name}
          </div>
          <div className={`${
              theme ? "text-zinc-800" : "text-zinc-200"
            } text-[13px] px-3 font-[500] `}>
            {user?.username}
          </div>
        </div>
      </div>
    </>
  );
};

export const Profile2 = ({player}:{player:User}) => {
  

  return (
    <>
      <div className="flex flex-row items-end Profile h-fit w-full mb-2 bg-zinc-500 rounded-lg p-2 md:p-5 ">
        <div className="Profile bg-zinc-800 size-35 md:size-55 p-1 rounded-md">
          <img
            className="rounded-sm size-full"
            src={player.profile ? player.profile : "/media/chessboard.png"}
            alt=""
          />
        </div>
        <div className="flex flex-col">
          <div
            className={`text-zinc-100 drop-shadow-sm/90 text-3xl md:text-5xl px-2 font-[900]`}
          >
            {player?.name}
          </div>
          <div className="text-zinc-100 text-sm px-3 font-[500] text-shadow-sm/40 ">
            {player?.username}
          </div>
        </div>
      </div>
    </>
  );
};
