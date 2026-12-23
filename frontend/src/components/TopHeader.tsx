import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../hooks/contextHook";
import axios from "axios";

export const TopHeader = () => {
  const navigate = useNavigate();
  const { user, setUser, theme, setTheme } = useUserContext();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const settingsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target as Node)
      ) {
        setSettingsOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    await axios.post("/auth/logout", {});
    setUser(null);
  }

  const initials = (user?.name || user?.username || "B")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <header className="absolute top-0 left-0 right-0 z-30 w-full pt-8 md:pt-8">
      <div className="mx-auto flex h-16 max-w-[2100px] items-center justify-between gap-4 px-6 md:px-12">
        <div className="flex items-center min-w-0">
          <button
            type="button"
            onClick={() => navigate("/home")}
            aria-label="BrootChess Home"
            className="flex items-center shrink-0 cursor-pointer text-[var(--foreground)] hover:opacity-85 transition-opacity"
          >
            <img
              className={`h-15 w-9 ${theme ? "" : "invert"}`}
              src="/media/Broot.png"
              alt="BrootChess"
            />
          </button>
        </div>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => navigate("/social")}
            aria-label="Notifications and Socials"
            data-tooltip="Socials"
            className="ui-button ui-button--ghost ui-button--icon"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
          </button>

          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setSettingsOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Settings"
              aria-expanded={settingsOpen}
              className="ui-button ui-button--ghost ui-button--icon"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`size-6 transition-transform duration-200 ${
                  settingsOpen ? "rotate-45" : ""
                }`}
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>

            {settingsOpen && (
              <div
                role="menu"
                aria-label="Settings menu"
                className="ui-dropdown absolute right-0 mt-2 w-66 !p-2"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setTheme(!theme)}
                  className="w-full justify-between text-lg !px-3 !py-2.5"
                >
                  <span>Theme</span>
                  <span className="ui-badge text-sm">{theme ? "Light" : "Dark"}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full justify-between text-lg !px-3 !py-2.5"
                >
                  <span>Sound Effects</span>
                  <span className="text-xs text-[var(--foreground-muted)]">
                    On
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full justify-between text-lg !px-3 !py-2.5"
                >
                  <span>Board Coordinates</span>
                  <span className="text-base text-[var(--foreground-muted)]">
                    Show
                  </span>
                </button>
              </div>
            )}
          </div>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setSettingsOpen(false);
              }}
              aria-label="Profile menu"
              aria-expanded={profileOpen}
              className="flex size-14 items-center ml-2 justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface-secondary)] text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)] cursor-pointer"
            >
              {user?.profile ? (
                <img
                  src={user.profile}
                  alt={user.name || user.username}
                  className="size-full object-cover"
                />
              ) : (
                <span>{initials}</span>
              )}
            </button>

            {profileOpen && (
              <div
                role="menu"
                aria-label="Profile menu"
                className="ui-dropdown absolute right-0 mt-2 w-66 !p-4"
              >
                <div className=" pb-2.5">
                  <div className="truncate text-lg font-semibold text-[var(--foreground)]">
                    {user?.name || "Player"}
                  </div>
                  <div className="truncate text-xs text-[var(--foreground-muted)]">
                    @{user?.username || "player"}
                  </div>
                </div>
                <hr className="ui-divider my-1.5" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate(`/profile/${user?.id}`);
                  }}
                  className="w-full text-lg !px-0 !py-2.5"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full text-lg !px-0 !py-2.5"
                >
                  Account Settings
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full text-lg !px-0 !py-2.5"
                >
                  Game Preferences
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full text-lg !px-0 !py-2.5"
                >
                  Achievements
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="w-full text-lg !px-0 !py-2.5"
                >
                  Help &amp; Shortcuts
                </button>
                <hr className="ui-divider my-1.5" />
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="ui-button ui-button--primary ui-button--md w-full !border-red-500 !bg-red-400/80 !text-white !shadow-[0_3px_0_#f87171] hover:!bg-red-400 active:!shadow-[0_1px_0_#f87171] [text-shadow:0_0_6px_rgba(185,28,28,0.95),0_1px_2px_rgba(153,27,27,0.9)]"
                  >
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
