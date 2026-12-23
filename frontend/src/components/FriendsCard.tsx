import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../hooks/contextHook";
import { useSendNotification } from "../hooks/NotificationHook";

export const FriendsCard = () => {
  const { friends } = useUserContext();
  const { sendNotification } = useSendNotification();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-start justify-end p-2 md:p-4">
      <AnimatePresence mode="wait" initial={false}>
        {isOpen ? (
          <motion.div
            key="friends-panel"
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="ui-card flex h-full w-full max-w-xl lg:ml-auto flex-col !rounded-2xl bg-[var(--surface)]/85 p-4 backdrop-blur-md md:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                Friends ({friends?.length ?? 0})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate("/social")}
                  aria-label="Find friends"
                  data-tooltip="Find Friends"
                  className="ui-button ui-button--secondary ui-button--icon !size-10 !rounded-full"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Collapse friends list"
                  data-tooltip="Collapse"
                  className="ui-button ui-button--secondary ui-button--icon !size-10 !rounded-full"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-6 mr-1"
                  >
                    <path d="M5 12h11" />
                    <path d="m11 6 6 6-6 6" />
                    <path d="M20 5v14" />
                  </svg>
                </button>
              </div>
            </div>

      <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto custom-scroll pr-1">
        {friends && friends.length > 0 ? (
          friends.map((friend) => {
            const friendInitial = (friend.name || friend.username || "P")
              .trim()
              .charAt(0)
              .toUpperCase();

            return (
              <div
                key={friend.id}
                className="flex items-center justify-between gap-3.5 rounded-xl border border-zinc-800/50 px-3 py-3 transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)]/70"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/profile/${friend.id}`)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-left cursor-pointer"
                >
                  <div className="relative size-17 shrink-0">
                    <div className="flex size-full items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface-secondary)] text-base font-semibold text-[var(--foreground)]">
                      {friend.profile ? (
                        <img
                          src={friend.profile}
                          alt={friend.name || friend.username}
                          className="size-full object-cover"
                        />
                      ) : (
                        <span>{friendInitial}</span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-[var(--surface)] bg-[var(--foreground-muted)]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-lg font-medium text-[var(--foreground)]">
                      {friend.name || friend.username}
                    </div>
                    <div className="text-xs text-[var(--foreground-muted)]">
                      Rapid {friend.rating?.rapid ?? 500}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate("/social")}
                    aria-label={`Message ${friend.name || friend.username}`}
                    data-tooltip="Message"
                    className="ui-button ui-button--secondary ui-button--icon shrink-0  !p-2"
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
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      sendNotification(
                        friend.id,
                        "CHALLENGE",
                        "Challenged you for a friendly Rapid Match"
                      )
                    }
                    aria-label={`Challenge ${friend.name || friend.username}`}
                    data-tooltip="Challenge"
                    className="ui-button ui-button--secondary ui-button--icon shrink-0 !p-2 "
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
            <button
              type="button"
              onClick={() => navigate("/social")}
              aria-label="Add friend"
              className="ui-button ui-button--secondary ui-button--icon !size-12 !rounded-full"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </button>
            <p className="text-sm text-[var(--foreground-muted)]">
              No friends yet
            </p>
          </div>
        )}
      </div>

      {friends && friends.length > 4 && (
        <div className="mt-3 flex justify-center border-t border-[var(--divider)] pt-3">
          <button
            type="button"
            onClick={() => navigate("/social")}
            className="flex items-center gap-1 text-xs font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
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
      )}
          </motion.div>
        ) : friends && friends.length > 0 ? (
          <motion.button
            key="friends-collapsed-list"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            aria-label="Expand friends list"
            className="flex flex-col items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] p-2 shadow-[var(--shadow-lg)] cursor-pointer transition-transform hover:scale-[1.02]"
          >
            {friends.map((friend) => {
              const friendInitial = (friend.name || friend.username || "P")
                .trim()
                .charAt(0)
                .toUpperCase();

              return (
                <div
                  key={friend.id}
                  className="pointer-events-none relative size-11 shrink-0"
                >
                  <div className="flex size-full items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface-secondary)] text-sm font-semibold text-[var(--foreground)]">
                    {friend.profile ? (
                      <img
                        src={friend.profile}
                        alt={friend.name || friend.username}
                        className="size-full object-cover"
                      />
                    ) : (
                      <span>{friendInitial}</span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-[var(--surface-elevated)] bg-[var(--foreground-muted)]"
                  />
                </div>
              );
            })}
          </motion.button>
        ) : (
          <motion.button
            key="friends-collapsed-empty"
            type="button"
            onClick={() => navigate("/social")}
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            aria-label="Add new friend"
            data-tooltip="Add Friend"
            className="ui-button ui-button--ghost ui-button--icon !size-12 !rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] shadow-[var(--shadow-lg)] hover:bg-[var(--surface-hover)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
